# Novel Reader

เว็บอ่านนิยายส่วนตัว รองรับนิยายต้นฉบับและโหมดแปลเทียบต้นฉบับ (parallel reader) พร้อมอภิธานศัพท์

## Tech Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS + shadcn/ui
- Prisma 6 + PostgreSQL (Supabase)
- Deploy บน Vercel

## การพัฒนา

```bash
npm install
npm run dev
```

## Environment Variables

คัดลอก `.env.example` เป็น `.env` แล้วใส่ค่าจาก Supabase:

```bash
DATABASE_URL="postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres?sslmode=require"
DIRECT_DATABASE_URL="postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres?sslmode=require"
```

## การตั้งค่า Database (Supabase)

### วิธีที่ 1: รัน Prisma Migration (แนะนำ)

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### วิธีที่ 2: รัน SQL ผ่าน Supabase SQL Editor

ถ้ารัน migration จากเครื่องไม่ได้ ให้เปิดไฟล์ `prisma/migration_init.sql` แล้วคัดลอก SQL ทั้งหมดไปรันที่ **Supabase Dashboard > SQL Editor > New query**

## การ Deploy บน Vercel

1. เชื่อม GitHub repo `wattanapongsayut/Novel-Reader` กับ Vercel
2. ใส่ Environment Variables ใน Vercel:
   - `DATABASE_URL`
   - `DIRECT_DATABASE_URL`
3. กด Deploy

## โครงสร้างหน้า

- `/` — หน้าแรก
- `/catalog` — คลังนิยาย
- `/novel/[slug]` — รายละเอียดนิยาย
- `/read/[novel]/[chapter]` — หน้าอ่านบท (รองรับโหมด แปล/ต้นฉบับ/คู่ขนาน)
