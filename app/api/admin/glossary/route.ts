import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const novelId = searchParams.get("novelId");
  if (!novelId) {
    return NextResponse.json({ error: "novelId required" }, { status: 400 });
  }
  const entries = await prisma.glossaryEntry.findMany({
    where: { novelId },
    orderBy: { term: "asc" },
  });
  return NextResponse.json(entries);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const entry = await prisma.glossaryEntry.create({
    data: {
      novelId: body.novelId,
      term: body.term,
      translation: body.translation,
      reading: body.reading || null,
      note: body.note || null,
      category: body.category || null,
    },
  });
  return NextResponse.json(entry);
}
