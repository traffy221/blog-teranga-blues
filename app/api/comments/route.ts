import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createCommentForSlug } from "@/lib/comments";

const commentSchema = z.object({
  slug: z
    .string()
    .min(1, "Article invalide")
    .max(180)
    .refine(
      (val) => !val.includes("..") && !val.includes("/") && !val.includes("\\"),
      "Identifiant d'article invalide"
    ),
  author: z.string().trim().min(2, "Le pseudo doit contenir au moins 2 caractères").max(60),
  email: z.string().trim().email("Adresse email invalide").max(120),
  comment: z
    .string()
    .trim()
    .min(10, "Le commentaire doit contenir au moins 10 caractères")
    .max(1500, "Le commentaire ne peut pas dépasser 1500 caractères"),
  honeypot: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (typeof body?.honeypot === "string" && body.honeypot.trim().length > 0) {
      return NextResponse.json({ error: "Requête rejetée" }, { status: 400 });
    }

    const validatedData = commentSchema.parse(body);

    await createCommentForSlug({
      slug: validatedData.slug,
      author: validatedData.author,
      email: validatedData.email,
      comment: validatedData.comment,
    });

    return NextResponse.json({ success: true, pending: true }, { status: 202 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.issues },
        { status: 400 }
      );
    }

    if (error instanceof Error) {
      if (error.message === "POST_NOT_FOUND") {
        return NextResponse.json({ error: "Article introuvable" }, { status: 404 });
      }
      if (error.message === "STORAGE_UNCONFIGURED") {
        return NextResponse.json(
          { error: "Les commentaires sont fermés pour le moment." },
          { status: 503 }
        );
      }
    }

    console.error("Comment submission error:", error);
    return NextResponse.json(
      { error: "Impossible d'enregistrer le commentaire pour le moment." },
      { status: 500 }
    );
  }
}
