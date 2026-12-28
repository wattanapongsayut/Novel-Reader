"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface GlossaryEntry {
  id: string;
  term: string;
  translation: string;
  reading: string | null;
  note: string | null;
  category: string | null;
}

export default function GlossaryAdminPage() {
  const { id: novelId } = useParams();
  const [entries, setEntries] = useState<GlossaryEntry[]>([]);
  const [novelTitle, setNovelTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<GlossaryEntry | null>(null);
  const [form, setForm] = useState<Partial<GlossaryEntry>>({});

  useEffect(() => {
    fetch(`/api/admin/glossary?novelId=${novelId}`)
      .then((r) => r.json())
      .then((data) => {
        setEntries(data);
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
    setEditing(null);
    setForm({ term: "", translation: "", reading: "", note: "", category: "" });
  }

  function startEdit(entry: GlossaryEntry) {
    setEditing(entry);
    setForm({ ...entry });
  }

  async function handleSave() {
    const url = editing ? `/api/admin/glossary/${editing.id}` : "/api/admin/glossary";
    const method = editing ? "PUT" : "POST";
    const body = { ...form, novelId };

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const saved = await res.json();
    if (editing) {
      setEntries((prev) => prev.map((e) => (e.id === saved.id ? saved : e)));
    } else {
      setEntries((prev) => [...prev, saved]);
    }
    setEditing(null);
    setForm({});
  }

  async function handleDelete(entryId: string) {
    if (!confirm("ลบคำศัพท์นี้?")) return;
    await fetch(`/api/admin/glossary/${entryId}`, { method: "DELETE" });
    setEntries((prev) => prev.filter((e) => e.id !== entryId));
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
      <div className="mx-auto max-w-3xl space-y-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            กลับ Admin
          </Link>
        </Button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">จัดการ Glossary</h1>
            <p className="text-muted-foreground">{novelTitle}</p>
          </div>
          <Button onClick={startNew}>
            <Plus className="mr-2 h-4 w-4" />
            เพิ่มคำศัพท์
          </Button>
        </div>

        {(editing !== null || Object.keys(form).length > 0) && (
          <Card>
            <CardContent className="space-y-4 p-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>คำศัพท์ต้นฉบับ</Label>
                  <Input
                    value={form.term || ""}
                    onChange={(e) => setForm({ ...form, term: e.target.value })}
                    placeholder="江辰"
                  />
                </div>
                <div className="space-y-2">
                  <Label>คำแปล</Label>
                  <Input
                    value={form.translation || ""}
                    onChange={(e) => setForm({ ...form, translation: e.target.value })}
                    placeholder="เจียงฉิน"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>อ่านว่า (optional)</Label>
                  <Input
                    value={form.reading || ""}
                    onChange={(e) => setForm({ ...form, reading: e.target.value })}
                    placeholder="เจียง-ฉิน"
                  />
                </div>
                <div className="space-y-2">
                  <Label>หมวดหมู่</Label>
                  <Input
                    value={form.category || ""}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    placeholder="ชื่อตัวละคร"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>หมายเหตุ</Label>
                <Input
                  value={form.note || ""}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="คำอธิบายเพิ่มเติม"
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
          {entries.map((entry) => (
            <Card key={entry.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <span className="font-semibold">{entry.term}</span>
                  <span className="text-muted-foreground"> → {entry.translation}</span>
                  {entry.reading && <span className="text-sm text-muted-foreground"> ({entry.reading})</span>}
                  {entry.category && <span className="ml-2 text-xs text-muted-foreground">[{entry.category}]</span>}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => startEdit(entry)}>แก้ไข</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(entry.id)}>ลบ</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
