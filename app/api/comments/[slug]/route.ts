import { NextRequest, NextResponse } from "next/server";
import { getCommentsForSlug } from "@/lib/comments";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { comments, storage } = await getCommentsForSlug(slug);
    return NextResponse.json({ comments, storage });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json(
      { error: "Impossible de charger les commentaires", comments: [] },
      { status: 500 }
    );
  }
}
