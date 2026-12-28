import { prisma } from "./prisma";

export type NovelWithChapters = Awaited<ReturnType<typeof getNovelBySlug>>;

export async function getNovels() {
  return prisma.novel.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      _count: {
        select: { chapters: true },
      },
    },
  });
}

export async function getNovelBySlug(slug: string) {
  return prisma.novel.findUnique({
    where: { slug },
    include: {
      chapters: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          number: true,
          title: true,
          slug: true,
          order: true,
          publishedAt: true,
        },
      },
      _count: {
        select: { glossary: true },
      },
    },
  });
}

export async function getChapter(novelSlug: string, chapterSlug: string) {
  return prisma.chapter.findUnique({
    where: {
      novelId_slug: {
        novelId: (
          await prisma.novel.findUnique({
            where: { slug: novelSlug },
            select: { id: true },
          })
        )?.id ?? "",
        slug: chapterSlug,
      },
    },
    include: {
      novel: {
        select: {
          id: true,
          slug: true,
          title: true,
          isTranslation: true,
          sourceLanguage: true,
          targetLanguage: true,
          chapters: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              number: true,
              slug: true,
              title: true,
            },
          },
        },
      },
    },
  });
}

export async function getAdjacentChapters(
  novelId: string,
  currentOrder: number
) {
  const [prev, next] = await Promise.all([
    prisma.chapter.findFirst({
      where: { novelId, order: { lt: currentOrder } },
      orderBy: { order: "desc" },
      select: { slug: true },
    }),
    prisma.chapter.findFirst({
      where: { novelId, order: { gt: currentOrder } },
      orderBy: { order: "asc" },
      select: { slug: true },
    }),
  ]);
  return { prev, next };
}
