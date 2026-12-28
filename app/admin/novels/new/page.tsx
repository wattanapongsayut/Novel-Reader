import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NovelForm } from "@/components/admin/novel-form";

export default function NewNovelPage() {
  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="mx-auto max-w-3xl space-y-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin" className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            กลับ Admin
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">เพิ่มนิยาย</h1>
        <NovelForm />
      </div>
    </div>
  );
}
