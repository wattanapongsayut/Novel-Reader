"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Chapter {
  id: string;
  number: number;
  title: string | null;
  slug: string;
  content: string | null;
  originalContent: string | null;
  order: number;
}

export default function ChaptersAdminPage() {
  const { id: novelId } = useParams();
  const router = useRouter();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [novelTitle, setNovelTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Chapter | null>(null);
  const [form, setForm] = useState<Partial<Chapter>>({});

  useEffect(() => {
    fetch(`/api/admin/chapters?novelId=${novelId}`)
      .then((r) => r.json())
      .then((data) => {
        setChapters(data);
        setLoading(false);
      });
    fetch(`/api/admin/novels`)
      .then((r) => r.json())
      .then((novels) => {
        const novel = novels.find((n: { id: string; title: string }) => n.id === novelId);
        if (novel) setNovelTitle(novel.title);
      });
  }, [novelId]);

  function startNew() {
    const nextNumber = chapters.length > 0 ? Math.max(...chapters.map((c) => c.number)) + 1 : 1;
    setEditing(null);
    setForm({
      number: nextNumber,
      slug: `ch-${nextNumber}`,
      title: "",
      content: "",
      originalContent: "",
      order: nextNumber,
    });
  }

  function startEdit(chapter: Chapter) {
    setEditing(chapter);
    setForm({ ...chapter });
  }

  async function handleSave() {
    const url = editing ? `/api/admin/chapters/${editing.id}` : "/api/admin/chapters";
    const method = editing ? "PUT" : "POST";
    const body = { ...form, novelId };

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const saved = await res.json();
    if (editing) {
      setChapters((prev) => prev.map((c) => (c.id === saved.id ? saved : c)));
    } else {
      setChapters((prev) => [...prev, saved]);
    }
    setEditing(null);
    setForm({});
  }

  async function handleDelete(chapterId: string) {
    if (!confirm("ลบบทนี้?")) return;
    await fetch(`/api/admin/chapters/${chapterId}`, { method: "DELETE" });
    setChapters((prev) => prev.filter((c) => c.id !== chapterId));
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
      <div className="mx-auto max-w-4xl space-y-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            กลับ Admin
          </Link>
        </Button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">จัดการบท</h1>
            <p className="text-muted-foreground">{novelTitle}</p>
          </div>
          <Button onClick={startNew}>
            <Plus className="mr-2 h-4 w-4" />
            เพิ่มบท
          </Button>
        </div>

        {(editing !== null || Object.keys(form).length > 0) && (
          <Card>
            <CardContent className="space-y-4 p-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>เลขบท</Label>
                  <Input
                    type="number"
                    value={form.number || ""}
                    onChange={(e) => setForm({ ...form, number: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Slug</Label>
                  <Input
                    value={form.slug || ""}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>ชื่อบท</Label>
                  <Input
                    value={form.title || ""}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>เนื้อหาแปล</Label>
                <Textarea
                  value={form.content || ""}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label>เนื้อหาต้นฉบับ (สำหรับโหมดแปล)</Label>
                <Textarea
                  value={form.originalContent || ""}
                  onChange={(e) => setForm({ ...form, originalContent: e.target.value })}
                  rows={6}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSave}>บันทึก</Button>
                <Button variant="outline" onClick={() => { setEditing(null); setForm({}); }}>ยกเลิก</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-2">
          {chapters.map((chapter) => (
            <Card key={chapter.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <span className="font-semibold">บทที่ {chapter.number}</span>
                  {chapter.title && <span className="text-muted-foreground"> — {chapter.title}</span>}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => startEdit(chapter)}>แก้ไข</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(chapter.id)}>ลบ</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
