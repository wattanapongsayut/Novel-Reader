import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const novels = await prisma.novel.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      _count: {
        select: { chapters: true, glossary: true },
      },
    },
  });
  return NextResponse.json(novels);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const novel = await prisma.novel.create({
    data: {
      slug: body.slug,
      title: body.title,
      originalTitle: body.originalTitle || null,
      author: body.author || null,
      translator: body.translator || null,
      synopsis: body.synopsis || null,
      coverImage: body.coverImage || null,
      status: body.status || "ONGOING",
      sourceLanguage: body.sourceLanguage || null,
      targetLanguage: body.targetLanguage || null,
      isTranslation: body.isTranslation ?? false,
      tags: body.tags || [],
      publication: body.publication || null,
    },
  });
  return NextResponse.json(novel);
}
