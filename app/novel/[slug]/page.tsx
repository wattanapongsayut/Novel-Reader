import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpenText, Languages, ListOrdered } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/header";
import { getNovelBySlug } from "@/lib/novels";

interface NovelPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({ params }: NovelPageProps) {
  const { slug } = await params;
  const novel = await getNovelBySlug(slug);
  if (!novel) return { title: "ไม่พบนิยาย" };
  return {
    title: `${novel.title} - Novel Reader`,
    description: novel.synopsis ?? undefined,
  };
}

export default async function NovelPage({ params }: NovelPageProps) {
  const { slug } = await params;
  const novel = await getNovelBySlug(slug);

  if (!novel) {
    notFound();
  }

  const tags = novel.tags ?? [];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="border-b bg-muted/30 py-6">
          <div className="container mx-auto max-w-5xl px-4">
            <Button variant="ghost" size="sm" asChild className="mb-3 -ml-2">
              <Link href="/catalog" className="flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" />
                กลับคลังนิยาย
              </Link>
            </Button>

            <div className="flex flex-col gap-4 md:flex-row">
              <div className="relative aspect-[3/4] w-full max-w-[200px] overflow-hidden rounded-lg bg-muted shadow-sm">
                {novel.coverImage ? (
                  <img
                    src={novel.coverImage}
                    alt={novel.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <BookOpenText className="h-16 w-16 opacity-40" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-2xl font-bold md:text-3xl">{novel.title}</h1>
                {novel.originalTitle && (
                  <p className="text-muted-foreground">{novel.originalTitle}</p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {novel.isTranslation && (
                    <Badge variant="secondary">
                      <Languages className="mr-1 h-3 w-3" />
                      {novel.sourceLanguage} → {novel.targetLanguage}
                    </Badge>
                  )}
                  <Badge variant="outline">{statusLabel(novel.status)}</Badge>
                  <Badge variant="outline">{novel.chapters.length} บท</Badge>
                  {novel.author && (
                    <span className="text-sm text-muted-foreground">
                      ผู้แต่ง: {novel.author}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <p className="mt-4 max-w-2xl whitespace-pre-line text-muted-foreground">
                  {novel.synopsis ?? "ไม่มีเรื่องย่อ"}
                </p>

                {novel.translator && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    แปลโดย: {novel.translator}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Chapters */}
        <section className="container mx-auto max-w-5xl px-4 py-8">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
            <ListOrdered className="h-5 w-5" />
            รายการบท
          </h2>

          <div className="grid gap-2">
            {novel.chapters.length === 0 ? (
              <Card>
                <CardContent className="py-6 text-center text-muted-foreground">
                  ยังไม่มีบทในเรื่องนี้
                </CardContent>
              </Card>
            ) : (
              novel.chapters.map((chapter) => (
                <Card key={chapter.id} className="transition-colors hover:border-primary/50">
                  <CardContent className="p-0">
                    <Link
                      href={`/read/${novel.slug}/${chapter.slug}`}
                      className="flex items-center justify-between px-4 py-3"
                    >
                      <div>
                        <span className="font-medium">
                          บทที่ {chapter.number}
                          {chapter.title ? ` — ${chapter.title}` : ""}
                        </span>
                      </div>
                      <ArrowLeft className="h-4 w-4 rotate-180 text-muted-foreground" />
                    </Link>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function statusLabel(status: string) {
  switch (status) {
    case "ONGOING":
      return "ยังเขียน";
    case "COMPLETED":
      return "จบแล้ว";
    case "HIATUS":
      return "พัก";
    case "DROPPED":
      return "เลิกแปล";
    default:
      return status;
  }
}
