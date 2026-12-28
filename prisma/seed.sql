-- Seed sample data for Novel Reader
-- Run this in Supabase SQL Editor after running migration_init.sql

WITH novels AS (
  INSERT INTO "Novel" ("id", "slug", "title", "originalTitle", "author", "translator", "synopsis", "sourceLanguage", "targetLanguage", "isTranslation", "status", "tags", "publication", "publishedAt", "updatedAt")
  VALUES
    (gen_random_uuid(), 'reborn-no-love', 'เกิดใหม่ทั้งที ใครเขาจะมีความรักกัน!', '重生之不想谈恋爱', 'ใบ้เสี่ยว', 'Pekun', 'ตรากตรำสู้ชีวิตมาจนถึงอายุ 38 ปี ก็ยังไม่มีปัญญาซื้อบ้าน พอจะแต่งงานก็โดนเรียกสินสอรตั้งสามแสนหยวน เจียงฉินได้ย้อนเวลากลับมาตอนอายุ 18 พร้อมความตั้งใจว่าจะไม่ยุ่งกับความรักอีกต่อไป', 'ZH', 'TH', true, 'ONGOING', ARRAY['เกิดใหม่','โรแมนติก','ดราม่า'], 'webnovel', NOW(), NOW()),
    (gen_random_uuid(), 'sword-demon-ascends', 'จอมดาบพิฆาตสวรรค์', '剑魔天下', 'เฉินเสี่ยว', 'Pekun', 'เด็กหนุ่มผู้สูญเสียครอบครัวจากสำนักใหญ่ ได้รับมรดกวิชาดาบต้องห้าม และตั้งปณิธานว่าจะล้างแค้นด้วยดาบในมือ', 'ZH', 'TH', true, 'ONGOING', ARRAY['กำลังภายใน','แค้น','ต่อสู้'], 'webnovel', NOW(), NOW()),
    (gen_random_uuid(), 'coffee-shop-ghost', 'ร้านกาแฟที่มีแต่เรื่องราว', NULL, 'Pekun', NULL, 'ร้านกาแฟเล็กๆ ในซอกตึกเก่า ที่ทุกค่ำคืนจะมีแขกพิเศษมาเล่าเรื่องที่ไม่เคยบอกใคร', NULL, NULL, false, 'COMPLETED', ARRAY['แฟนตาซี','ชีวิตประจำวัน','สั้น'], 'original', NOW(), NOW())
  RETURNING "id", "slug"
)
INSERT INTO "Chapter" ("id", "novelId", "number", "title", "slug", "content", "originalContent", "order", "publishedAt", "createdAt", "updatedAt")
SELECT gen_random_uuid(), n."id", c.number, c.title, c.slug, c.content, c.originalContent, c."order", NOW(), NOW(), NOW()
FROM novels n
JOIN LATERAL (
  VALUES
    (1, 'บทที่ 1 ย้อนเวลากลับมา', 'ch-1', 'เจียงฉินลืมตาตื่นขึ้นมาในห้องนอนที่คุ้นเคย แต่กลับเป็นห้องที่เขาไม่ได้เห็นมานานกว่ายี่สิบปี...', '江辰睁开眼睛，发现自己躺在熟悉又陌生的房间里。这是二十年前的高中宿舍...', 1),
    (2, 'บทที่ 2 เป้าหมายใหม่', 'ch-2', 'ถ้าชาติที่แล้วต้องเสียใจเพราะความรัก ชาตินี้เขาขอเลือกเงินและอาชีพก่อน...', '既然上一世为爱所伤，这一世他选择先立业...', 2),
    (3, 'บทที่ 3 คนที่ไม่คาดคิด', 'ch-3', 'ระหว่างที่เจียงฉินกำลังวางแผนชีวิต ใครบางคนที่เคยทำให้หัวใจสลายก็ปรากฏตัวขึ้นอีกครั้ง...', '就在江辰规划人生时，那个曾让他心碎的身影再次出现在教室门口...', 3)
) AS c(number, title, slug, content, originalContent, "order") ON TRUE
WHERE n."slug" IN ('reborn-no-love', 'sword-demon-ascends');

WITH novels AS (
  SELECT "id" FROM "Novel" WHERE "slug" = 'reborn-no-love'
)
INSERT INTO "GlossaryEntry" ("id", "novelId", "term", "translation", "reading", "note", "category", "createdAt", "updatedAt")
SELECT gen_random_uuid(), novels."id", g.term, g.translation, g.reading, g.note, g.category, NOW(), NOW()
FROM novels
CROSS JOIN (
  VALUES
    ('江辰', 'เจียงฉิน', 'เจียง-ฉิน', NULL, 'ชื่อตัวละคร'),
    ('彩礼', 'สินสอรต', NULL, NULL, 'คำศัพท์'),
    ('重生', 'เกิดใหม่', NULL, NULL, 'คำศัพท์')
) AS g(term, translation, reading, note, category);

WITH novels AS (
  SELECT "id" FROM "Novel" WHERE "slug" = 'coffee-shop-ghost'
)
INSERT INTO "Chapter" ("id", "novelId", "number", "title", "slug", "content", "originalContent", "order", "publishedAt", "createdAt", "updatedAt")
SELECT gen_random_uuid(), novels."id", c.number, c.title, c.slug, c.content, c.originalContent, c."order", NOW(), NOW(), NOW()
FROM novels
CROSS JOIN (
  VALUES
    (1, 'บทที่ 1 แขกคนแรก', 'ch-1', 'เที่ยงคืนครึ่ง ประตูร้านกาแฟเปิดออก เสียงกระดิ่งดังวังเบา ผู้หญิงคนหนึ่งเดินเข้ามาพร้อมร่มยาว...', NULL, 1),
    (2, 'บทที่ 2 เมนูพิเศษ', 'ch-2', 'เธอสั่งกาแฟดำร้อนที่ไม่มีในเมนู แล้วเริ่มเล่าเรื่องของคนที่เธอเคยรอ...', NULL, 2)
) AS c(number, title, slug, content, originalContent, "order");
