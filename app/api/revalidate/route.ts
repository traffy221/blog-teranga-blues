import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const revalidateSchema = z.object({
  path: z.string().min(1).startsWith("/"),
  secret: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const expectedSecret = process.env.REVALIDATION_SECRET;
    if (!expectedSecret) {
      return NextResponse.json(
        { error: "Revalidation secret not configured" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = revalidateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    if (parsed.data.secret !== expectedSecret) {
      return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
    }

    revalidatePath(parsed.data.path);
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json({ error: "Error revalidating" }, { status: 500 });
  }
}
