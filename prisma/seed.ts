import { prisma } from "../lib/prisma";

async function main() {
  // Seed sample novels
  const novels = await Promise.all([
    prisma.novel.create({
      data: {
        slug: "reborn-no-love",
        title: "เกิดใหม่ทั้งที ใครเขาจะมีความรักกัน!",
        originalTitle: "重生之不想谈恋爱",
        author: "ใบ้เสี่ยว",
        translator: "Pekun",
        synopsis:
          "ตรากตรำสู้ชีวิตมาจนถึงอายุ 38 ปี ก็ยังไม่มีปัญญาซื้อบ้าน พอจะแต่งงานก็โดนเรียกสินสอรตั้งสามแสนหยวน เจียงฉินได้ย้อนเวลากลับมาตอนอายุ 18 พร้อมความตั้งใจว่าจะไม่ยุ่งกับความรักอีกต่อไป",
        sourceLanguage: "ZH",
        targetLanguage: "TH",
        isTranslation: true,
        status: "ONGOING",
        tags: ["เกิดใหม่", "โรแมนติก", "ดราม่า"],
        publication: "webnovel",
      },
    }),
    prisma.novel.create({
      data: {
        slug: "sword-demon-ascends",
        title: "จอมดาบพิฆาตสวรรค์",
        originalTitle: "剑魔天下",
        author: "เฉินเสี่ยว",
        translator: "Pekun",
        synopsis:
          "เด็กหนุ่มผู้สูญเสียครอบครัวจากสำนักใหญ่ ได้รับมรดกวิชาดาบต้องห้าม และตั้งปณิธานว่าจะล้างแค้นด้วยดาบในมือ",
        sourceLanguage: "ZH",
        targetLanguage: "TH",
        isTranslation: true,
        status: "ONGOING",
        tags: ["กำลังภายใน", "แค้น", "ต่อสู้"],
        publication: "webnovel",
      },
    }),
    prisma.novel.create({
      data: {
        slug: "coffee-shop-ghost",
        title: "ร้านกาแฟที่มีแต่เรื่องราว",
        synopsis:
          "ร้านกาแฟเล็กๆ ในซอกตึกเก่า ที่ทุกค่ำคืนจะมีแขกพิเศษมาเล่าเรื่องที่ไม่เคยบอกใคร",
        author: "Pekun",
        status: "COMPLETED",
        isTranslation: false,
        tags: ["แฟนตาซี", "ชีวิตประจำวัน", "สั้น"],
        publication: "original",
      },
    }),
  ]);

  // Seed chapters
  for (const novel of novels) {
    if (novel.isTranslation) {
      await prisma.chapter.createMany({
        data: [
          {
            novelId: novel.id,
            number: 1,
            slug: "ch-1",
            title: "บทที่ 1 ย้อนเวลากลับมา",
            content:
              "เจียงฉินลืมตาตื่นขึ้นมาในห้องนอนที่คุ้นเคย แต่กลับเป็นห้องที่เขาไม่ได้เห็นมานานกว่ายี่สิบปี...",
            originalContent:
              "江辰睁开眼睛，发现自己躺在熟悉又陌生的房间里。这是二十年前的高中宿舍...",
            order: 1,
          },
          {
            novelId: novel.id,
            number: 2,
            slug: "ch-2",
            title: "บทที่ 2 เป้าหมายใหม่",
            content:
              "ถ้าชาติที่แล้วต้องเสียใจเพราะความรัก ชาตินี้เขาขอเลือกเงินและอาชีพก่อน...",
            originalContent:
              "既然上一世为爱所伤，这一世他选择先立业...",
            order: 2,
          },
          {
            novelId: novel.id,
            number: 3,
            slug: "ch-3",
            title: "บทที่ 3 คนที่ไม่คาดคิด",
            content:
              "ระหว่างที่เจียงฉินกำลังวางแผนชีวิต ใครบางคนที่เคยทำให้หัวใจสลายก็ปรากฏตัวขึ้นอีกครั้ง...",
            originalContent:
              "就在江辰规划人生时，那个曾让他心碎的身影再次出现在教室门口...",
            order: 3,
          },
        ],
      });

      // Seed glossary
      await prisma.glossaryEntry.createMany({
        data: [
          {
            novelId: novel.id,
            term: "江辰",
            translation: "เจียงฉิน",
            reading: "เจียง-ฉิน",
            category: "ชื่อตัวละคร",
          },
          {
            novelId: novel.id,
            term: "彩礼",
            translation: "สินสอรต",
            category: "คำศัพท์",
          },
          {
            novelId: novel.id,
            term: "重生",
            translation: "เกิดใหม่",
            category: "คำศัพท์",
          },
        ],
      });
    } else {
      await prisma.chapter.createMany({
        data: [
          {
            novelId: novel.id,
            number: 1,
            slug: "ch-1",
            title: "บทที่ 1 แขกคนแรก",
            content:
              "เที่ยงคืนครึ่ง ประตูร้านกาแฟเปิดออก เสียงกระดิ่งดังวังเบา ผู้หญิงคนหนึ่งเดินเข้ามาพร้อมร่มยาว...",
            order: 1,
          },
          {
            novelId: novel.id,
            number: 2,
            slug: "ch-2",
            title: "บทที่ 2 เมนูพิเศษ",
            content:
              "เธอสั่งกาแฟดำร้อนที่ไม่มีในเมนู แล้วเริ่มเล่าเรื่องของคนที่เธอเคยรอ...",
            order: 2,
          },
        ],
      });
    }
  }

  console.log(`Seeded ${novels.length} novels`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
