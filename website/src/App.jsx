import { useEffect, useState, lazy, Suspense } from 'react'
import { lessons } from './lessons.js'

const LessonDetail = lazy(() => import('./LessonDetail.jsx'))

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash || '#/')
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash || '#/')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function Header() {
  return (
    <header className="border-b border-divider bg-paper-base/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
        <a href="#/" className="flex items-center gap-3 group">
          <span
            aria-hidden
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-saffron/15 border border-accent-saffron text-accent-maroon font-serif text-xl"
          >
            ☸
          </span>
          <span className="font-serif text-lg md:text-xl text-ink-primary group-hover:text-accent-maroon transition-colors">
            ไวยากรณ์ภาษาบาลี
          </span>
        </a>
        <nav className="text-sm font-thai text-ink-soft hidden sm:flex gap-5">
          <a href="#/" className="hover:text-accent-maroon">หน้าแรก</a>
          <a href="#/about" className="hover:text-accent-maroon">เกี่ยวกับ</a>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-divider mt-16 py-8">
      <div className="max-w-5xl mx-auto px-5 text-sm text-ink-soft font-thai flex flex-col md:flex-row justify-between gap-2">
        <span>© คอร์สสอนไวยากรณ์ภาษาบาลี</span>
        <span className="italic">สุวิชาโน ภวํ โหติ — ผู้รู้ดี ย่อมเป็นผู้เจริญ</span>
      </div>
    </footer>
  )
}

function Hero() {
  return (
    <section className="border-b border-divider bg-paper-deep/40">
      <div className="max-w-5xl mx-auto px-5 py-14 md:py-20">
        <p className="font-thai text-sm uppercase tracking-[0.2em] text-accent-maroon mb-3">
          Course Syllabus
        </p>
        <h1 className="font-serif text-3xl md:text-5xl text-ink-primary mb-4 leading-tight">
          คอร์สสอนไวยากรณ์ภาษาบาลี
        </h1>
        <p className="font-pali italic text-ink-soft text-lg md:text-xl mb-6">
          Pāli Grammar — from the alphabet to translation
        </p>
        <p className="font-thai text-ink-soft max-w-2xl leading-relaxed">
          หลักสูตร 12 บทเรียน สำหรับมือใหม่ — เริ่มจากระบบเสียง การผันนาม กิริยา ไปจนถึงสมาส ตัทธิต และการแปลประโยคบาลี
          เนื้อหาเรียบง่าย เหมาะกับการศึกษาด้วยตนเองและประกอบการสอน
        </p>
      </div>
    </section>
  )
}

function LessonCard({ lesson }) {
  return (
    <a
      href={`#/lesson/${lesson.id}`}
      className="group block rounded-lg border border-divider bg-paper-base hover:border-accent-saffron hover:shadow-md transition-all p-5 md:p-6"
    >
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-3xl md:text-4xl text-accent-saffron tabular-nums w-12 shrink-0">
          {String(lesson.id).padStart(2, '0')}
        </span>
        <div className="flex-1">
          <h3 className="font-serif text-lg md:text-xl text-ink-primary group-hover:text-accent-maroon transition-colors mb-1">
            {lesson.title}
          </h3>
          <p className="font-thai text-sm text-ink-soft leading-relaxed">
            {lesson.summary}
          </p>
        </div>
        <span className="font-serif text-accent-saffron opacity-0 group-hover:opacity-100 transition-opacity text-xl">→</span>
      </div>
    </a>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <main className="max-w-5xl mx-auto px-5 py-10 md:py-14">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif text-2xl md:text-3xl text-ink-primary">บทเรียนทั้งหมด</h2>
          <span className="font-thai text-sm text-ink-soft">{lessons.length} บท</span>
        </div>
        <div className="grid gap-3 md:gap-4">
          {lessons.map((l) => (
            <LessonCard key={l.id} lesson={l} />
          ))}
        </div>
      </main>
    </>
  )
}

function About() {
  return (
    <main className="max-w-article mx-auto px-5 py-12 lesson-content">
      <h1>เกี่ยวกับคอร์สนี้</h1>
      <p>
        คอร์ส "ไวยากรณ์ภาษาบาลี" รวบรวมหลักไวยากรณ์พื้นฐานสำหรับผู้เริ่มต้น
        เนื้อหาแบ่งออกเป็น 12 บทเรียน เรียงลำดับตามความยากง่าย
        เพื่อให้ผู้เรียนสามารถศึกษาด้วยตนเองหรือใช้ประกอบการเรียนการสอนได้
      </p>
      <p>
        <a href="#/">← กลับหน้าแรก</a>
      </p>
    </main>
  )
}

export default function App() {
  const hash = useHashRoute()
  const match = hash.match(/^#\/lesson\/(\d+)/)

  let view
  if (match) {
    const id = match[1]
    view = (
      <Suspense
        fallback={
          <div className="max-w-article mx-auto px-5 py-16 text-center text-ink-soft font-thai">
            กำลังโหลดบทเรียน…
          </div>
        }
      >
        <LessonDetail id={id} />
      </Suspense>
    )
  } else if (hash.startsWith('#/about')) {
    view = <About />
  } else {
    view = <Home />
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper-base">
      <Header />
      <div className="flex-1">{view}</div>
      <Footer />
    </div>
  )
}
