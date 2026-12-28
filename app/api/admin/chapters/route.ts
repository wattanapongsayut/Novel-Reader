import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const novelId = searchParams.get("novelId");
  if (!novelId) {
    return NextResponse.json({ error: "novelId required" }, { status: 400 });
  }
  const chapters = await prisma.chapter.findMany({
    where: { novelId },
    orderBy: { order: "asc" },
  });
  return NextResponse.json(chapters);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const chapter = await prisma.chapter.create({
    data: {
      novelId: body.novelId,
      number: body.number,
      title: body.title || null,
      slug: body.slug,
      content: body.content || null,
      originalContent: body.originalContent || null,
      order: body.order ?? body.number,
    },
  });
  return NextResponse.json(chapter);
}
