# Requirements: คอร์สสอนไวยากรณ์ภาษาบาลี — Course Syllabus Website

> **เอกสารฉบับนี้:** Brief ให้ AI สร้างเว็บไซต์ course syllabus สำหรับวิชาไวยากรณ์ภาษาบาลี โดยใช้ pattern เดียวกับโปรเจกต์ DCI AI-First Web Development Course ที่มีอยู่แล้ว
>
> **วิธีใช้:** วางไฟล์นี้ใน root ของโฟลเดอร์โปรเจกต์ใหม่ → สั่ง AI ว่า *"อ่าน `requirements.md` แล้วถามฉันก่อน 5 คำถามที่ยังไม่ชัด ก่อนเริ่มสร้างโปรเจกต์"*

---

## 1. Context & Goals

### 1.1 โปรเจกต์นี้คืออะไร
สร้างเว็บไซต์ **course syllabus** สำหรับวิชา "ไวยากรณ์ภาษาบาลี" ที่ทำหน้าที่:
- แสดงภาพรวมหลักสูตร (รายชื่อบทเรียน + คำอธิบาย)
- มีหน้ารายละเอียดของแต่ละบทเรียน (render จากไฟล์ markdown)
- Deploy ขึ้น GitHub Pages ได้

### 1.2 กลุ่มเป้าหมาย
- พระภิกษุ-สามเณรที่กำลังศึกษาบาลี (เปรียญธรรม)
- นักศึกษามหาวิทยาลัยสายพระพุทธศาสนา
- ฆราวาสที่สนใจเรียนบาลีด้วยตนเอง
- ครู/อาจารย์ที่ต้องการสื่อการสอน

### 1.3 เป้าหมายผู้ใช้
- เห็นโครงสร้างทั้งคอร์สในหน้าเดียว
- คลิกอ่านรายละเอียดแต่ละบทเรียนแบบสบายตา
- มี Pali script แสดงชัดเจน (รวมเครื่องหมายเสริม เช่น ā, ī, ū, ṃ, ñ, ṭ, ḍ, ṇ)
- อ่านตารางผัน (declension/conjugation) ได้ง่ายบนทั้ง desktop และมือถือ

---

## 2. Reference Project (Pattern ที่ใช้ตาม)

โปรเจกต์อ้างอิง: **DCI AI-First Web Development Course**
- Repo: https://github.com/purivaro/AI-First-Web-Development-Course
- Live: https://purivaro.github.io/AI-First-Web-Development-Course/

**Pattern ที่ควรลอกตาม:**
- Vite + React + Tailwind CSS
- Markdown content อยู่ในโฟลเดอร์ `/markdown` แยกจาก website
- หน้าแรกเป็น syllabus overview ที่มีการ์ดของแต่ละบทเรียน
- หน้ารายละเอียด: `#/lesson/<id>` hash route ใช้ ReactMarkdown render
- Build output ไปที่ `/docs` สำหรับ GitHub Pages
- Code-splitting: แต่ละบทเรียนเป็น chunk แยก (dynamic import)

**Pattern ที่ไม่ควรลอก (ปรับใหม่):**
- ❌ ธีม cyberpunk/glass-panel ของ DCI → ✅ ใช้ธีมที่เรียบ สงบ เหมาะกับงานวิชาการ-ศาสนา
- ❌ สีเขียวฟลูออเรสเซนต์/ม่วง → ✅ ใช้สีโทนคลาสสิก (กระดาษเก่า, ทอง, แดงเลือดหมู)
- ❌ ฟอนต์ display แบบ techy → ✅ ฟอนต์ serif ที่อ่านง่ายและรองรับเครื่องหมายบาลี

---

## 3. Course Content Structure (แนะนำ — ปรับได้ตามต้องการ)

> 📌 **TODO ก่อนเริ่ม:** ผู้สอนต้องตัดสินใจว่าจะมีกี่บทและหัวข้ออะไรบ้าง โครงด้านล่างเป็นตัวอย่างที่ใช้ได้

### โครงร่างแนะนำ: 12 บทเรียน (สอนต่อเนื่อง 1 ภาคการศึกษา)

| # | บทเรียน | ประเด็นหลัก |
|---|---|---|
| 1 | **ปฐมนิเทศ & ระบบเสียงบาลี (Phonology)** | สระ-พยัญชนะ, การออกเสียง, การเขียนด้วยอักษรไทย-โรมัน |
| 2 | **สนธิ (Sandhi)** | การเชื่อมเสียงระหว่างคำ |
| 3 | **นามศัพท์ — ปุงลิงค์ (Masculine Nouns)** | การผันนามปุงลิงค์ การันต์ a, i, u |
| 4 | **นามศัพท์ — อิตถีลิงค์ (Feminine Nouns)** | การผันนามอิตถีลิงค์ การันต์ ā, i, ī, u, ū |
| 5 | **นามศัพท์ — นปุงสกลิงค์ (Neuter Nouns)** | การผันนามนปุงสกลิงค์ |
| 6 | **สรรพนาม & คุณนาม (Pronouns & Adjectives)** | สรรพนาม, สังขยา, คุณนาม |
| 7 | **กิริยาอาขยาต — ปัจจุบันกาล** | ธาตุ, วิภัตติ, การประกอบกิริยากาลปัจจุบัน |
| 8 | **กิริยาอาขยาต — อดีตกาล & อนาคตกาล** | อชชัตตนี, ภวิสสันติ |
| 9 | **กิริยากิตก์ (Participles)** | กิริยาเป็นนาม, ปัจจัยกิตก์ |
| 10 | **สมาส (Compounds)** | กัมมธารยะ, ตัปปุริสะ, ทวันทวะ, พหุพพีหิ |
| 11 | **ตัทธิต (Taddhita)** | การสร้างคำใหม่ด้วยปัจจัย |
| 12 | **การแปลประโยค (Translation)** | การวิเคราะห์ประโยคและแปลข้อความสั้น |

**หรือโครงสั้นกว่า (6 บทเรียน) — สำหรับคอร์สแนะนำ/เร่งรัด:**
1. ระบบเสียง + สนธิ
2. นาม 3 ลิงค์
3. สรรพนาม + กิริยาปัจจุบัน
4. กิริยากาลอื่น + กิริยากิตก์
5. สมาส + ตัทธิต
6. การแปลประโยค + โปรเจกต์จบ

### โครงของแต่ละไฟล์ `lesson-N.md` (template)
```markdown
# 📖 บทที่ N — [ชื่อบทเรียน]

> **ระยะเวลา:** X ชั่วโมง
> **กลุ่มเป้าหมาย:** [ระบุ]
> **เป้าหมายเมื่อจบบท:** [3-5 ข้อ]

---

## ⏱️ ภาพรวม
| ช่วง | เวลา | เนื้อหา |
|---|---|---|
| 1 | ... | ... |

---

## 🎯 ส่วนที่ 1 — [หัวข้อ]
*(X นาที)*

### 1.1 [หัวข้อย่อย]
[เนื้อหา]

### 1.2 ตารางผัน
| วิภัตติ | เอกพจน์ | พหูพจน์ |
|---|---|---|
| ... | ... | ... |

### 1.3 ตัวอย่างประโยค
**บาลี:** *Buddho dhammaṃ deseti.*
**แปล:** พระพุทธเจ้าทรงแสดงธรรม

---

## 📋 แบบฝึกหัด
1. ผันคำว่า ... ให้ครบทุกวิภัตติ
2. แปลประโยค: ...

---

## 📚 อ้างอิง
- คัมภีร์/หนังสือที่ใช้
```

---

## 4. Tech Stack

### 4.1 ตายตัว (ตามแบบ DCI)
- **Framework:** React 18+ ผ่าน Vite
- **Styling:** Tailwind CSS 3.x
- **Markdown:** `react-markdown` + `remark-gfm` (รองรับตาราง, checklist, strikethrough)
- **Build target:** `/docs` สำหรับ GitHub Pages
- **Routing:** Hash-based (`#/lesson/1`) — ไม่ต้องตั้ง server config

### 4.2 เพิ่มเติมเฉพาะคอร์สบาลี
- **ฟอนต์รองรับ Pali diacritics:**
  - แนะนำ: **Noto Serif** (รองรับ Latin extended + IAST diacritics ครบ)
  - สำหรับ Pali script แบบ Devanagari: **Noto Sans Devanagari**
  - สำหรับ Pali script แบบไทย: **Sarabun**, **TH Sarabun New** หรือ **IBM Plex Sans Thai**
- **Math/Linguistic notation (ถ้าจำเป็น):** ไม่ต้องใช้ — บาลีพื้นฐานใช้แค่ตารางก็พอ
- **Audio (optional):** ถ้าอยากมีการออกเสียง → ใช้ `<audio>` tag ธรรมดา host ไฟล์ใน Drive/Cloudflare

### 4.3 ห้าม (อย่าใช้)
- ❌ Next.js — overkill สำหรับ static site
- ❌ TypeScript ในเฟสแรก — เพิ่มความซับซ้อน ใช้ JSX ก่อน
- ❌ State management library (Redux/Zustand) — useState พอ
- ❌ Custom webpack — Vite พอ

---

## 5. File Structure

```
pali-grammar-course/
├── markdown/                       # เนื้อหาทั้งหมด
│   ├── overview.md                 # ภาพรวมหลักสูตร
│   ├── lesson-1.md                 # บทที่ 1
│   ├── lesson-2.md
│   ├── ...
│   ├── lesson-12.md
│   └── WORKLOG.md                  # บันทึกความคืบหน้า
├── website/                        # Vite React app
│   ├── src/
│   │   ├── App.jsx                 # หน้าแรก + router
│   │   ├── LessonDetail.jsx        # หน้ารายละเอียด
│   │   ├── main.jsx
│   │   ├── App.css / index.css
│   │   └── assets/                 # รูป, ฟอนต์
│   ├── public/
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── docs/                           # Build output → GitHub Pages
│   └── (auto-generated)
├── .gitignore
├── README.md
└── requirements.md                 # ไฟล์นี้
```

---

## 6. Design Direction

### 6.1 อารมณ์ที่ต้องการ
**"คัมภีร์โบราณในรูปแบบดิจิทัล"** — สงบ, มีศักดิ์ศรี, อ่านง่าย, ไม่รบกวนสายตา
- เปรียบเทียบ: เว็บอย่าง Wikipedia, Stanford Encyclopedia of Philosophy, Internet Sacred Text Archive
- ไม่ใช่: อนิเมะ, gaming, cyberpunk

### 6.2 Color Palette (แนะนำ)
| Token | Hex | ใช้ตอนไหน |
|---|---|---|
| `paper-base` | `#FAF7F0` | พื้นหลังหลัก (สีกระดาษเก่า) |
| `paper-deep` | `#F0E9D6` | พื้นหลังของ card |
| `ink-primary` | `#2C2416` | สีตัวอักษรหลัก |
| `ink-soft` | `#6B5D45` | สีตัวอักษรรอง |
| `accent-saffron` | `#D4A04F` | สีเน้น (ปุ่ม, header) — โทนทอง/เหลืองส้ม |
| `accent-maroon` | `#7A2E1F` | สีเน้นแรง (link, important) |
| `divider` | `#D9CFB7` | เส้นแบ่ง |

> 💡 หรือเลือก palette อื่นที่ผู้สอนชอบ — แต่ขอให้เป็นโทน **ดิน-ดอกไม้-คัมภีร์** ไม่ใช่ neon

### 6.3 Typography
- **Heading:** Noto Serif หรือ Cormorant Garamond (เน้น classic + รองรับ diacritics)
- **Body (English/Pali):** Noto Serif หรือ Crimson Text
- **Body (Thai):** IBM Plex Sans Thai หรือ Sarabun
- **Pali inline:** ใช้ `<em>` กับ font-style: italic เพื่อแยกชัดจากภาษาไทย
- **Monospace (ตัวอย่างโค้ดถ้ามี):** JetBrains Mono

### 6.4 Layout
- **หน้าแรก:** Hero สั้นๆ + รายการบทเรียนเรียงเป็นการ์ดแนวตั้ง (ไม่ต้องสลับซ้าย-ขวาเหมือน DCI)
- **หน้ารายละเอียด:** Article-style เต็มความกว้าง max-width ~720-800px (อ่านสบาย)
- **Sticky TOC (optional):** sidebar ขวาแสดง section ในหน้านี้

### 6.5 ไม่ใช้
- Glassmorphism / backdrop-blur
- Animations แรงๆ (เน้น transition นุ่มๆ พอ)
- Gradient ฉูดฉาด

---

## 7. Routing & Components

### 7.1 Routes
| Path | แสดง |
|---|---|
| `/` | หน้าแรก — overview + รายการบทเรียน |
| `#/lesson/1`...`#/lesson/N` | หน้ารายละเอียดบทเรียน |
| `#/about` (optional) | เกี่ยวกับผู้สอน |

### 7.2 Components หลัก
- `<App />` — router หลัก + state การ load lesson
- `<LessonCard />` — การ์ดบทเรียนบนหน้าแรก
- `<LessonDetail />` — หน้ารายละเอียด (ใช้ ReactMarkdown render)
- `<Header />` — โลโก้ + ลิงก์
- `<Footer />` — ข้อมูลผู้สอน + license

### 7.3 Dynamic Import (สำคัญ)
ใช้ pattern เดียวกับ DCI:
```jsx
const lessonLoaders = {
  '1': () => import('../../markdown/lesson-1.md?raw').then(m => m.default),
  '2': () => import('../../markdown/lesson-2.md?raw').then(m => m.default),
  // ...
};
```
→ แต่ละบทเรียนเป็น chunk แยก โหลดเมื่อเข้าหน้า

---

## 8. Content Writing Guidelines

### 8.1 มาตรฐานการเขียน Pali
- **Romanization:** ใช้ **IAST** (International Alphabet of Sanskrit Transliteration) → ā, ī, ū, ṃ, ñ, ṭ, ḍ, ṇ, ḷ
  - ตัวอย่าง: *Buddho*, *dhammaṃ*, *saṅgho*
- **อักษรไทย:** เมื่อเขียนคำบาลีด้วยอักษรไทย ใช้รูปแบบที่ผู้เรียนคุ้นเคย
  - ตัวอย่าง: พุทฺโธ, ธมฺมํ, สงฺโฆ (ใส่พินทุที่พยัญชนะสะกด)
- **คำแปลไทย:** ใส่ในวงเล็บหรือบรรทัดถัดไป

### 8.2 รูปแบบตัวอย่างประโยค
```markdown
**บาลี:** *Buddho dhammaṃ deseti.*
**อักษรไทย:** พุทฺโธ ธมฺมํ เทเสติ ฯ
**แปล:** พระพุทธเจ้าทรงแสดงธรรม
**วิเคราะห์:**
- *Buddho* — นามปุงลิงค์ ปฐมาวิภัตติ เอกพจน์ (ประธาน)
- *dhammaṃ* — นามปุงลิงค์ ทุติยาวิภัตติ เอกพจน์ (กรรม)
- *deseti* — กิริยา ปัจจุบันกาล ปฐมบุรุษ เอกพจน์ (ทรงแสดง)
```

### 8.3 ตารางผัน (Declension/Conjugation)
ใช้ตาราง Markdown มาตรฐาน — ReactMarkdown + remark-gfm render เป็น `<table>` ได้

```markdown
**การผันนาม buddha (ปุงลิงค์ การันต์ a)**

| วิภัตติ | เอกพจน์ | พหูพจน์ |
|---|---|---|
| ปฐมา (กรรตา) | buddho | buddhā |
| ทุติยา (กรรม) | buddhaṃ | buddhe |
| ตติยา (กรณ) | buddhena | buddhehi |
| จตุตถี (สัมปทาน) | buddhāya / buddhassa | buddhānaṃ |
| ปัญจมี (อปาทาน) | buddhā / buddhasmā | buddhehi |
| ฉัฏฐี (สัมพันธ์) | buddhassa | buddhānaṃ |
| สัตตมี (อาธาร) | buddhe / buddhasmiṃ | buddhesu |
| อาลปนะ (เรียก) | buddha | buddhā |
```

---

## 9. Pali-Specific Considerations

### 9.1 Font Rendering
- ทดสอบกับเครื่องหมายครบ: **ā ī ū ṃ ñ ṭ ḍ ṇ ḷ ṛ ṝ**
- ทดสอบบนทุก browser (Chrome, Safari, Firefox)
- ทดสอบบนมือถือ — บาง font บนมือถือไม่มี diacritics → ต้อง embed Noto Serif จาก Google Fonts

### 9.2 Copy-Paste Friendliness
- ตัวอักษร Pali ในเว็บต้องเป็น Unicode ปกติ (ไม่ใช่ image) ผู้เรียนต้อง copy ไปค้นต่อใน digital dictionary ได้
- หลีกเลี่ยง custom font ที่ใช้ private code points

### 9.3 Search-Friendly
- ใช้ HTML semantic ปกติ — `<h1>`, `<h2>`, `<p>`, `<table>` — เพื่อให้ Google index คำบาลีได้

### 9.4 Optional: Audio Pronunciation
ถ้าผู้สอนอยากใส่เสียง:
- Host ไฟล์ MP3 ใน Google Drive / Cloudflare R2
- Markdown ใส่ลิงก์: `[🔊 ฟังการออกเสียง](url)` หรือใช้ raw HTML `<audio controls src="url"></audio>`

---

## 10. Initial Setup Commands

```bash
# 1. สร้าง Vite project ในโฟลเดอร์ website
cd pali-grammar-course
npm create vite@latest website -- --template react
cd website
npm install

# 2. ติดตั้ง Tailwind + Markdown
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-markdown remark-gfm

# 3. ตั้งค่า Vite สำหรับ GitHub Pages
# แก้ vite.config.js: base: '/pali-grammar-course/'
# ตั้ง build.outDir: '../docs'

# 4. ตั้งค่า Tailwind
# แก้ tailwind.config.js: content paths + color palette ตามส่วนที่ 6.2

# 5. สร้าง folder markdown + ไฟล์เปล่าก่อน
mkdir ../markdown
touch ../markdown/lesson-{1..12}.md
touch ../markdown/overview.md
touch ../markdown/WORKLOG.md

# 6. รัน dev server
npm run dev
```

---

## 11. Deployment (GitHub Pages)

1. Build: `cd website && npm run build` → output ไปที่ `/docs`
2. Commit + push
3. GitHub repo → Settings → Pages → Source: `main /docs`
4. URL: `https://<username>.github.io/<repo-name>/`

---

## 12. คำถามที่ AI ควรถามก่อนเริ่มสร้าง

ก่อนเริ่ม coding ให้ AI ถามผู้ใช้ก่อน เพื่อให้ผลลัพธ์ตรงเป้า:

1. **จำนวนบทเรียน** — 12 บทตามแนะนำ หรือกี่บท?
2. **ระดับผู้เรียน** — มือใหม่ล้วน หรือมีพื้นฐานบ้างแล้ว?
3. **ใช้อักษรอะไรหลัก** — ไทย, โรมัน (IAST), หรือทั้งคู่?
4. **สีหลักของแบรนด์** — Saffron-Maroon ตามแนะนำ หรือสีอื่น?
5. **มีโลโก้/รูปประจำคอร์สหรือยัง?**
6. **ใส่ audio ไหม?**
7. **ชื่อ repo + ชื่อ GitHub user สำหรับ deploy?**

---

## 13. Workflow แนะนำ (ทำตามลำดับ)

1. **Phase 1 — Scaffold (30 นาที):** ตั้งค่า Vite + Tailwind + folder structure
2. **Phase 2 — Design System (1 ชม):** Tailwind tokens + ฟอนต์ + component พื้นฐาน
3. **Phase 3 — หน้าแรก (2 ชม):** Hero + รายการบทเรียน + Card component
4. **Phase 4 — หน้ารายละเอียด (2 ชม):** Routing + ReactMarkdown + การ render ตารางผัน
5. **Phase 5 — Content (ผู้สอนเป็นคนเขียน):** เขียน `lesson-*.md` ทีละบท
6. **Phase 6 — Polish + Deploy (1 ชม):** ทดสอบ + build + push

---

## 14. ตัวอย่าง Prompt เริ่มต้น (สำหรับสั่ง AI ในโฟลเดอร์ใหม่)

> *"ฉันต้องการสร้างเว็บไซต์ course syllabus สำหรับวิชาไวยากรณ์ภาษาบาลี อ่านไฟล์ `requirements.md` ในโฟลเดอร์นี้ แล้วทำตามนี้:*
>
> *1. สรุปให้ฉันฟังก่อนว่าคุณเข้าใจ requirement ยังไง*
> *2. ถามฉัน 7 คำถามตามส่วนที่ 12 ใน requirement*
> *3. หลังจากฉันตอบครบ ให้เริ่ม Phase 1 (Scaffold) ตามส่วนที่ 13*
> *4. ระหว่างทำ ให้ commit เป็น phase — อย่ารวบยอด*
> *5. ทุกครั้งที่จบ phase ให้แสดงผลให้ฉันดูก่อน ค่อยไป phase ถัดไป"*
