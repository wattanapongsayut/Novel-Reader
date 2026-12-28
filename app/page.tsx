import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { NovelCard } from "@/components/novel-card";
import { getNovels } from "@/lib/novels";

export const metadata = {
  title: "Novel Reader - หน้าแรก",
  description: "อ่านนิยายต้นฉบับและนิยายแปลคู่ต้นฉบับ พร้อมอภิธานศัพท์",
};

export default async function HomePage() {
  const novels = await getNovels();
  const featured = novels[0];
  const recent = novels.slice(1, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b bg-muted/30 py-12">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <BookOpen className="h-4 w-4" />
                <span>เว็บอ่านนิยายส่วนตัว</span>
              </div>
              <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                อ่านนิยายต้นฉบับและแบบแปลคู่ต้นฉบับ
              </h1>
              <p className="max-w-xl text-muted-foreground">
                คลังนิยายที่รวมทั้งนิยายต้นฉบับและนิยายแปล พร้อมโหมดอ่านแบบเทียบเคียงและอภิธานศัพท์
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <Link href="/catalog">
                    ดูคลังนิยาย
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured + Recent */}
        <section className="container mx-auto max-w-5xl px-4 py-10">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">นิยายล่าสุด</h2>
            <Link
              href="/catalog"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              ดูทั้งหมด
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {novels.length === 0 ? (
              <p className="text-muted-foreground">ยังไม่มีนิยายในระบบ</p>
            ) : (
              novels.map((novel) => <NovelCard key={novel.id} novel={novel} />)
            )}
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container mx-auto max-w-5xl px-4 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Novel Reader — สร้างเพื่อการอ่านส่วนตัว
        </div>
      </footer>
    </div>
  );
}
