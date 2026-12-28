import { notFound } from "next/navigation";
import { ChapterReader } from "@/components/chapter-reader";
import { getAdjacentChapters, getChapter } from "@/lib/novels";

interface ReadPageProps {
  params: Promise<{ novelSlug: string; chapterSlug: string }>;
}

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({ params }: ReadPageProps) {
  const { novelSlug, chapterSlug } = await params;
  const chapter = await getChapter(novelSlug, chapterSlug);
  if (!chapter) return { title: "ไม่พบบท" };
  return {
    title: `บทที่ ${chapter.number}${chapter.title ? ` — ${chapter.title}` : ""} - ${chapter.novel.title}`,
  };
}

export default async function ReadPage({ params }: ReadPageProps) {
  const { novelSlug, chapterSlug } = await params;
  const chapter = await getChapter(novelSlug, chapterSlug);

  if (!chapter) {
    notFound();
  }

  const { prev, next } = await getAdjacentChapters(
    chapter.novel.id,
    chapter.order
  );

  return (
    <ChapterReader
      novel={chapter.novel}
      chapter={{
        id: chapter.id,
        number: chapter.number,
        title: chapter.title,
        content: chapter.content,
        originalContent: chapter.originalContent,
      }}
      prevSlug={prev?.slug}
      nextSlug={next?.slug}
    />
  );
}
