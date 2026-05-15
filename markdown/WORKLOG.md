# WORKLOG — คอร์สสอนไวยากรณ์ภาษาบาลี

> บันทึกความคืบหน้าการพัฒนาเนื้อหาและเว็บไซต์

## 2026-05-15

- ✅ Phase 1 — Scaffold เสร็จ
  - ตั้งค่า Vite + React + Tailwind CSS
  - กำหนด color palette (paper / saffron / maroon) + ฟอนต์ Noto Serif / IBM Plex Sans Thai
  - หน้าแรก (Home) + Hero + รายการบทเรียน 12 บท
  - หน้ารายละเอียดบทเรียน (LessonDetail) ใช้ ReactMarkdown + remark-gfm
  - Routing แบบ hash (`#/lesson/N`) พร้อม code-splitting ต่อบท
  - สร้าง stub markdown สำหรับ 12 บท + overview
  - ตั้งค่า `base: '/pali-grammar-course/'` และ `outDir: '../docs'`

## งานถัดไป

- [ ] เขียนเนื้อหา lesson-2 ถึง lesson-12 ให้ครบ
- [ ] ทดสอบการแสดงผลตารางผันบนมือถือ
- [ ] เพิ่มหน้า /about พร้อมข้อมูลผู้สอน
- [ ] ทดสอบ build แล้ว deploy GitHub Pages
