import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const chapter = await prisma.chapter.update({
    where: { id },
    data: {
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.chapter.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
