import { prisma, withPrisma } from "./prisma";

export type NovelWithChapters = Awaited<ReturnType<typeof getNovelBySlug>>;

function getClient() {
  return process.env.NODE_ENV === "production" ? undefined : prisma;
}

export async function getNovels() {
  const run = async (client: typeof prisma) =>
    client.novel.findMany({
      orderBy: { updatedAt: "desc" },
      include: {
        _count: {
          select: { chapters: true },
        },
      },
    });

  if (process.env.NODE_ENV === "production") {
    return withPrisma(run);
  }
  return run(prisma);
}

export async function getNovelBySlug(slug: string) {
  const run = async (client: typeof prisma) =>
    client.novel.findUnique({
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

  if (process.env.NODE_ENV === "production") {
    return withPrisma(run);
  }
  return run(prisma);
}

export async function getChapter(novelSlug: string, chapterSlug: string) {
  const run = async (client: typeof prisma) => {
    const novel = await client.novel.findUnique({
      where: { slug: novelSlug },
      select: { id: true },
    });

    return client.chapter.findUnique({
      where: {
        novelId_slug: {
          novelId: novel?.id ?? "",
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
  };

  if (process.env.NODE_ENV === "production") {
    return withPrisma(run);
  }
  return run(prisma);
}

export async function getAdjacentChapters(
  novelId: string,
  currentOrder: number
) {
  const run = async (client: typeof prisma) => {
    const [prev, next] = await Promise.all([
      client.chapter.findFirst({
        where: { novelId, order: { lt: currentOrder } },
        orderBy: { order: "desc" },
        select: { slug: true },
      }),
      client.chapter.findFirst({
        where: { novelId, order: { gt: currentOrder } },
        orderBy: { order: "asc" },
        select: { slug: true },
      }),
    ]);
    return { prev, next };
  };

  if (process.env.NODE_ENV === "production") {
    return withPrisma(run);
  }
  return run(prisma);
}
