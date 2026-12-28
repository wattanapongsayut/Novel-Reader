import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const entry = await prisma.glossaryEntry.update({
    where: { id },
    data: {
      term: body.term,
      translation: body.translation,
      reading: body.reading || null,
      note: body.note || null,
      category: body.category || null,
    },
  });
  return NextResponse.json(entry);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.glossaryEntry.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
