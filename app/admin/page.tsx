"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Novel {
  id: string;
  slug: string;
  title: string;
  _count: { chapters: number; glossary: number };
}

export default function AdminPage() {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/novels")
      .then((r) => r.json())
      .then(setNovels)
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("ลบนิยายเรื่องนี้? บทและ glossary ที่เกี่ยวข้องจะถูกลบด้วย")) return;
    await fetch(`/api/admin/novels/${id}`, { method: "DELETE" });
    setNovels((prev) => prev.filter((n) => n.id !== id));
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground">จัดการนิยาย บท และ glossary</p>
          </div>
          <Button asChild>
            <Link href="/admin/novels/new">
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มนิยาย
            </Link>
          </Button>
        </div>

        <div className="grid gap-4">
          {novels.map((novel) => (
            <Card key={novel.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-semibold">{novel.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    /novel/{novel.slug} · {novel._count.chapters} บท · {novel._count.glossary} glossary
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/novels/${novel.id}/chapters`}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      บท
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/novels/${novel.id}/glossary`}>Glossary</Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/novels/${novel.id}/edit`}>แก้ไข</Link>
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(novel.id)}>
                    ลบ
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
