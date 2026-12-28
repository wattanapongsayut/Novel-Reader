import Link from "next/link";
import { BookOpenText, Languages } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface NovelCardProps {
  novel: {
    id: string;
    slug: string;
    title: string;
    originalTitle?: string | null;
    synopsis?: string | null;
    coverImage?: string | null;
    isTranslation: boolean;
    sourceLanguage?: string | null;
    targetLanguage?: string | null;
    status: string;
    tags?: string[] | null;
    _count: { chapters: number };
  };
  className?: string;
}

export function NovelCard({ novel, className }: NovelCardProps) {
  const tags = novel.tags ?? [];

  return (
    <Link href={`/novel/${novel.slug}`} className={cn("group block", className)}>
      <Card className="h-full overflow-hidden transition-colors hover:border-primary/50">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
          {novel.coverImage ? (
            <img
              src={novel.coverImage}
              alt={novel.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
              <BookOpenText className="h-12 w-12 opacity-50" />
            </div>
          )}
          {novel.isTranslation && (
            <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-medium backdrop-blur">
              <Languages className="h-3 w-3" />
              <span>
                {novel.sourceLanguage} → {novel.targetLanguage}
              </span>
            </div>
          )}
        </div>

        <CardContent className="flex flex-col gap-2 p-4">
          <h3 className="line-clamp-2 font-semibold leading-tight">{novel.title}</h3>
          {novel.originalTitle && (
            <p className="line-clamp-1 text-xs text-muted-foreground">{novel.originalTitle}</p>
          )}
          {novel.synopsis && (
            <p className="line-clamp-2 text-sm text-muted-foreground">{novel.synopsis}</p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            <Badge variant="secondary" className="text-xs">
              {novel._count.chapters} บท
            </Badge>
            <Badge variant="outline" className="text-xs">
              {statusLabel(novel.status)}
            </Badge>
            {tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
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
