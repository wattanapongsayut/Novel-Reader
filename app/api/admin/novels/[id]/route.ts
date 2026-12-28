import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const novel = await prisma.novel.update({
    where: { id },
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.novel.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
