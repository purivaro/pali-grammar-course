# คอร์สสอนไวยากรณ์ภาษาบาลี

เว็บไซต์ course syllabus วิชาไวยากรณ์ภาษาบาลี — 12 บทเรียน สำหรับมือใหม่

🔗 Live: https://purivaro.github.io/pali-grammar-course/

## โครงสร้างโปรเจกต์

```
pali-grammar-course/
├── markdown/          # เนื้อหาบทเรียนทั้งหมด (overview + lesson-1..12)
├── website/           # Vite + React + Tailwind app
└── docs/              # Build output → GitHub Pages
```

## พัฒนา

```bash
cd website
npm install
npm run dev
```

## Build & Deploy

```bash
cd website
npm run build          # → output ไปที่ ../docs/
# commit + push, GitHub Pages → Source: main /docs
```

## Tech Stack

- Vite + React 18 (JSX)
- Tailwind CSS 3
- react-markdown + remark-gfm
- Hash-based routing (ไม่ต้องตั้งค่า server)
