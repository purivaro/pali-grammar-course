export const lessons = [
  { id: 1,  title: 'ปฐมนิเทศ & ระบบเสียงบาลี',          summary: 'สระ-พยัญชนะ การออกเสียง การเขียนด้วยอักษรไทยและอักษรโรมัน (IAST)' },
  { id: 2,  title: 'สนธิ (Sandhi)',                       summary: 'หลักการเชื่อมเสียงระหว่างคำในภาษาบาลี' },
  { id: 3,  title: 'นามศัพท์ — ปุงลิงค์',                  summary: 'การผันนามปุงลิงค์ การันต์ a, i, u' },
  { id: 4,  title: 'นามศัพท์ — อิตถีลิงค์',                summary: 'การผันนามอิตถีลิงค์ การันต์ ā, i, ī, u, ū' },
  { id: 5,  title: 'นามศัพท์ — นปุงสกลิงค์',               summary: 'การผันนามนปุงสกลิงค์ การันต์ a, i, u' },
  { id: 6,  title: 'สรรพนาม & คุณนาม',                    summary: 'สรรพนาม สังขยา และคุณนาม' },
  { id: 7,  title: 'กิริยาอาขยาต — ปัจจุบันกาล',           summary: 'ธาตุ วิภัตติ การประกอบกิริยาในกาลปัจจุบัน' },
  { id: 8,  title: 'กิริยาอาขยาต — อดีตกาล & อนาคตกาล',    summary: 'อชชัตตนีและภวิสสันติวิภัตติ' },
  { id: 9,  title: 'กิริยากิตก์ (Participles)',           summary: 'กิริยาที่ทำหน้าที่เป็นนาม และปัจจัยกิตก์' },
  { id: 10, title: 'สมาส (Compounds)',                    summary: 'กัมมธารยะ ตัปปุริสะ ทวันทวะ พหุพพีหิ' },
  { id: 11, title: 'ตัทธิต (Taddhita)',                   summary: 'การสร้างคำใหม่ด้วยปัจจัยตัทธิต' },
  { id: 12, title: 'การแปลประโยค (Translation)',          summary: 'การวิเคราะห์ประโยคและแปลข้อความสั้น' },
]

export const lessonLoaders = {
  1:  () => import('../../markdown/lesson-1.md?raw').then(m => m.default),
  2:  () => import('../../markdown/lesson-2.md?raw').then(m => m.default),
  3:  () => import('../../markdown/lesson-3.md?raw').then(m => m.default),
  4:  () => import('../../markdown/lesson-4.md?raw').then(m => m.default),
  5:  () => import('../../markdown/lesson-5.md?raw').then(m => m.default),
  6:  () => import('../../markdown/lesson-6.md?raw').then(m => m.default),
  7:  () => import('../../markdown/lesson-7.md?raw').then(m => m.default),
  8:  () => import('../../markdown/lesson-8.md?raw').then(m => m.default),
  9:  () => import('../../markdown/lesson-9.md?raw').then(m => m.default),
  10: () => import('../../markdown/lesson-10.md?raw').then(m => m.default),
  11: () => import('../../markdown/lesson-11.md?raw').then(m => m.default),
  12: () => import('../../markdown/lesson-12.md?raw').then(m => m.default),
}
