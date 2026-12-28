import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NovelForm } from "@/components/admin/novel-form";
import { prisma } from "@/lib/prisma";

interface EditNovelPageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function EditNovelPage({ params }: EditNovelPageProps) {
  const { id } = await params;
  const novel = await prisma.novel.findUnique({ where: { id } });

  if (!novel) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="mx-auto max-w-3xl space-y-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            กลับ Admin
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">แก้ไขนิยาย</h1>
        <NovelForm initial={novel} novelId={novel.id} />
      </div>
    </div>
  );
}
