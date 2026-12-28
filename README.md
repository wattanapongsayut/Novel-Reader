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
# สำหรับ Vercel (ใช้ Supabase Connection Pooler)
DATABASE_URL="postgresql://postgres.[project-ref]:[password]@aws-1-[region].pooler.supabase.com:5432/postgres?pgbouncer=true"

# สำหรับรัน Prisma migration จากเครื่องตัวเอง
DIRECT_DATABASE_URL="postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres?sslmode=require"
```

> **สำคัญ:** บน Vercel ต้องใช้ **Connection Pooler** URL ของ Supabase ไม่ใช่ direct URL เพราะ serverless functions ต้องการ connection pooling ไม่งั้นจะเชื่อมต่อ database ไม่ได้

## การตั้งค่า Database (Supabase)

### 1. สร้าง tables

ไปที่ **Supabase Dashboard > SQL Editor > New query** แล้วรัน SQL จากไฟล์ `prisma/migration_init.sql`

### 2. Seed ข้อมูลตัวอย่าง

รัน SQL จากไฟล์ `prisma/seed.sql` ใน SQL Editor เดียวกัน

### หรือใช้ Prisma CLI (ถ้าเครื่องเชื่อมต่อ database ได้)

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

## การ Deploy บน Vercel

1. เชื่อม GitHub repo `wattanapongsayut/Novel-Reader` กับ Vercel
2. ใส่ Environment Variables ใน Vercel:
   - `DATABASE_URL` → ใช้ Supabase **Connection Pooler** URL
   - `DIRECT_DATABASE_URL` → ใช้ direct database URL (ใช้แค่ตอน migrate จากเครื่อง ไม่จำเป็นต้องใส่ใน Vercel แต่ใส่ไว้ก็ได้)
3. กด Deploy

## Admin Panel

เข้าที่ `/admin` แล้วใส่ username/password จาก environment variables (`ADMIN_USERNAME` / `ADMIN_PASSWORD`)

จัดการได้:
- เพิ่ม/แก้ไข/ลบ นิยาย
- จัดการบทของแต่ละเรื่อง (เนื้อหาแปล + ต้นฉบับ)
- จัดการ Glossary

## โครงสร้างหน้า

- `/` — หน้าแรก
- `/catalog` — คลังนิยาย
- `/novel/[slug]` — รายละเอียดนิยาย
- `/read/[novel]/[chapter]` — หน้าอ่านบท (รองรับโหมด แปล/ต้นฉบับ/คู่ขนาน)
