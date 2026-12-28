"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlignJustify,
  ArrowLeft,
  ArrowRight,
  Columns2,
  FileText,
  Settings2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type ViewMode = "translated" | "original" | "parallel";

interface ChapterReaderProps {
  novel: {
    slug: string;
    title: string;
    isTranslation: boolean;
    sourceLanguage?: string | null;
    targetLanguage?: string | null;
    chapters: { id: string; number: number; slug: string; title: string | null }[];
  };
  chapter: {
    id: string;
    number: number;
    title: string | null;
    content: string | null;
    originalContent: string | null;
  };
  prevSlug?: string | null;
  nextSlug?: string | null;
}

export function ChapterReader({
  novel,
  chapter,
  prevSlug,
  nextSlug,
}: ChapterReaderProps) {
  const [mode, setMode] = useState<ViewMode>(
    novel.isTranslation ? "translated" : "translated"
  );
  const [fontSize, setFontSize] = useState<number>(18);

  const currentIndex = novel.chapters.findIndex((c) => c.id === chapter.id);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Toolbar */}
      <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/novel/${novel.slug}`} className="flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{novel.title}</span>
            </Link>
          </Button>

          <div className="flex items-center gap-1 text-sm">
            {novel.isTranslation && (
              <Select
                value={mode}
                onValueChange={(v) => setMode(v as ViewMode)}
              >
                <SelectTrigger className="h-8 w-[120px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="translated">
                    <span className="flex items-center gap-2">
                      <FileText className="h-3.5 w-3.5" />
                      แปล
                    </span>
                  </SelectItem>
                  <SelectItem value="original">
                    <span className="flex items-center gap-2">
                      <AlignJustify className="h-3.5 w-3.5" />
                      ต้นฉบับ
                    </span>
                  </SelectItem>
                  <SelectItem value="parallel">
                    <span className="flex items-center gap-2">
                      <Columns2 className="h-3.5 w-3.5" />
                      คู่ขนาน
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            )}

            <Select
              value={String(fontSize)}
              onValueChange={(v) => setFontSize(Number(v))}
            >
              <SelectTrigger className="h-8 w-[80px] text-xs">
                <Settings2 className="mr-1 h-3.5 w-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[14, 16, 18, 20, 22, 24].map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}px
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Chapter content */}
      <main className="flex-1">
        <article className="container mx-auto max-w-4xl px-4 py-8">
          <div className="mb-8 text-center">
            <p className="text-sm text-muted-foreground">{novel.title}</p>
            <h1 className="mt-1 text-2xl font-bold">
              บทที่ {chapter.number}
              {chapter.title ? ` — ${chapter.title}` : ""}
            </h1>
          </div>

          <Card className={cn("p-6 sm:p-8", mode === "parallel" && "p-0")}>
            {mode === "translated" && (
              <div
                className="prose prose-stone max-w-none dark:prose-invert"
                style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
                dangerouslySetInnerHTML={{
                  __html: chapter.content ?? "ไม่มีเนื้อหา",
                }}
              />
            )}

            {mode === "original" && (
              <div
                className="prose prose-stone max-w-none dark:prose-invert"
                style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
                dangerouslySetInnerHTML={{
                  __html: chapter.originalContent ?? "ไม่มีเนื้อหาต้นฉบับ",
                }}
              />
            )}

            {mode === "parallel" && (
              <div className="grid gap-0 md:grid-cols-2">
                <div className="border-b p-6 sm:p-8 md:border-b-0 md:border-r">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {novel.sourceLanguage ?? "ต้นฉบับ"}
                  </p>
                  <div
                    className="prose prose-stone max-w-none dark:prose-invert"
                    style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
                    dangerouslySetInnerHTML={{
                      __html: chapter.originalContent ?? "ไม่มีเนื้อหาต้นฉบับ",
                    }}
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {novel.targetLanguage ?? "แปล"}
                  </p>
                  <div
                    className="prose prose-stone max-w-none dark:prose-invert"
                    style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
                    dangerouslySetInnerHTML={{
                      __html: chapter.content ?? "ไม่มีเนื้อหา",
                    }}
                  />
                </div>
              </div>
            )}
          </Card>
        </article>
      </main>

      {/* Navigation */}
      <div className="border-t bg-muted/30 py-4">
        <div className="container mx-auto flex max-w-4xl items-center justify-between px-4">
          <div>
            {prevSlug ? (
              <Button variant="outline" size="sm" asChild>
                <Link href={`/read/${novel.slug}/${prevSlug}`}>
                  <ArrowLeft className="mr-1 h-4 w-4" />
                  บทก่อนหน้า
                </Link>
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>
                <ArrowLeft className="mr-1 h-4 w-4" />
                บทก่อนหน้า
              </Button>
            )}
          </div>

          <Button variant="ghost" size="sm" asChild>
            <Link href={`/novel/${novel.slug}`}>
              รายการบท ({currentIndex + 1}/{novel.chapters.length})
            </Link>
          </Button>

          <div>
            {nextSlug ? (
              <Button variant="outline" size="sm" asChild>
                <Link href={`/read/${novel.slug}/${nextSlug}`}>
                  บทถัดไป
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled>
                บทถัดไป
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
