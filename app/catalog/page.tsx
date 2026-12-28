import { Header } from "@/components/header";
import { NovelCard } from "@/components/novel-card";
import { getNovels } from "@/lib/novels";

export const metadata = {
  title: "คลังนิยาย - Novel Reader",
  description: "รายการนิยายทั้งหมด ค้นหาและกรองตามภาษา แหล่งที่มา และแท็ก",
};

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const novels = await getNovels();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="border-b bg-muted/30 py-8">
          <div className="container mx-auto max-w-5xl px-4">
            <h1 className="text-2xl font-bold">คลังนิยาย</h1>
            <p className="mt-1 text-muted-foreground">
              นิยายทั้งหมดในระบบ ทั้งต้นฉบับและแปล
            </p>
          </div>
        </div>

        <section className="container mx-auto max-w-5xl px-4 py-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {novels.length === 0 ? (
              <p className="text-muted-foreground">ยังไม่มีนิยายในระบบ</p>
            ) : (
              novels.map((novel) => <NovelCard key={novel.id} novel={novel} />)
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
