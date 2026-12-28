"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

interface NovelFormData {
  slug?: string;
  title?: string;
  originalTitle?: string | null;
  author?: string | null;
  translator?: string | null;
  synopsis?: string | null;
  coverImage?: string | null;
  status?: string;
  sourceLanguage?: string | null;
  targetLanguage?: string | null;
  isTranslation?: boolean;
  tags?: string[];
  publication?: string | null;
}

interface NovelFormProps {
  initial?: NovelFormData;
  novelId?: string;
}

export function NovelForm({ initial, novelId }: NovelFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<NovelFormData>(
    initial || {
      status: "ONGOING",
      isTranslation: false,
      tags: [],
    }
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const url = novelId ? `/api/admin/novels/${novelId}` : "/api/admin/novels";
    const method = novelId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        tags: typeof form.tags === "string" ? (form.tags as string).split(",").map((t) => t.trim()).filter(Boolean) : form.tags,
      }),
    });

    setLoading(false);
    router.push("/admin");
  }

  function update(field: keyof NovelFormData, value: unknown) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="slug">Slug (URL)</Label>
              <Input
                id="slug"
                value={form.slug || ""}
                onChange={(e) => update("slug", e.target.value)}
                placeholder="my-novel"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">ชื่อเรื่อง</Label>
              <Input
                id="title"
                value={form.title || ""}
                onChange={(e) => update("title", e.target.value)}
                placeholder="ชื่อเรื่อง"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="originalTitle">ชื่อต้นฉบับ</Label>
              <Input
                id="originalTitle"
                value={form.originalTitle || ""}
                onChange={(e) => update("originalTitle", e.target.value || null)}
                placeholder="ชื่อภาษาต้นฉบับ"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">ผู้แต่ง</Label>
              <Input
                id="author"
                value={form.author || ""}
                onChange={(e) => update("author", e.target.value || null)}
                placeholder="ชื่อผู้แต่ง"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="translator">ผู้แปล</Label>
              <Input
                id="translator"
                value={form.translator || ""}
                onChange={(e) => update("translator", e.target.value || null)}
                placeholder="ชื่อผู้แปล"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="publication">แหล่งที่มา</Label>
              <Input
                id="publication"
                value={form.publication || ""}
                onChange={(e) => update("publication", e.target.value || null)}
                placeholder="webnovel, original"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="status">สถานะ</Label>
              <Select
                value={form.status || "ONGOING"}
                onValueChange={(v) => update("status", v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ONGOING">ยังเขียน</SelectItem>
                  <SelectItem value="COMPLETED">จบแล้ว</SelectItem>
                  <SelectItem value="HIATUS">พัก</SelectItem>
                  <SelectItem value="DROPPED">เลิกแปล</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sourceLanguage">แปลจาก (ภาษา)</Label>
              <Input
                id="sourceLanguage"
                value={form.sourceLanguage || ""}
                onChange={(e) => update("sourceLanguage", e.target.value || null)}
                placeholder="ZH"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetLanguage">แปลเป็น (ภาษา)</Label>
              <Input
                id="targetLanguage"
                value={form.targetLanguage || ""}
                onChange={(e) => update("targetLanguage", e.target.value || null)}
                placeholder="TH"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">แท็ก (คั่นด้วยลูกน้ำ)</Label>
            <Input
              id="tags"
              value={Array.isArray(form.tags) ? form.tags.join(", ") : ""}
              onChange={(e) => update("tags", e.target.value)}
              placeholder="เกิดใหม่, โรแมนติก, ดราม่า"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverImage">URL รูปปก</Label>
            <Input
              id="coverImage"
              value={form.coverImage || ""}
              onChange={(e) => update("coverImage", e.target.value || null)}
              placeholder="https://..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="synopsis">เรื่องย่อ</Label>
            <Textarea
              id="synopsis"
              value={form.synopsis || ""}
              onChange={(e) => update("synopsis", e.target.value || null)}
              placeholder="เรื่องย่อสั้นๆ"
              rows={4}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              id="isTranslation"
              type="checkbox"
              checked={form.isTranslation || false}
              onChange={(e) => update("isTranslation", e.target.checked)}
              className="h-4 w-4"
            />
            <Label htmlFor="isTranslation">เป็นนิยายแปล (แสดงต้นฉบับ/คู่ขนาน)</Label>
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? "กำลังบันทึก..." : novelId ? "บันทึก" : "สร้างนิยาย"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.push("/admin")}>
              ยกเลิก
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
