import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { lessons, lessonLoaders } from './lessons.js'

export default function LessonDetail({ id }) {
  const [content, setContent] = useState(null)
  const [error, setError] = useState(null)
  const numericId = Number(id)
  const lesson = lessons.find((l) => l.id === numericId)
  const prev = lessons.find((l) => l.id === numericId - 1)
  const next = lessons.find((l) => l.id === numericId + 1)

  useEffect(() => {
    setContent(null)
    setError(null)
    const loader = lessonLoaders[numericId]
    if (!loader) {
      setError('ไม่พบบทเรียนนี้')
      return
    }
    loader()
      .then(setContent)
      .catch((e) => setError(e.message || 'โหลดบทเรียนล้มเหลว'))
  }, [numericId])

  return (
    <article className="max-w-article mx-auto px-5 py-10 md:py-14">
      <nav className="mb-6 text-sm font-thai text-ink-soft">
        <a href="#/" className="hover:text-accent-maroon">← กลับสารบัญ</a>
      </nav>

      {lesson && (
        <header className="mb-8 pb-6 border-b border-divider">
          <p className="font-thai text-sm uppercase tracking-[0.18em] text-accent-maroon">
            บทที่ {lesson.id}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl mt-2 text-ink-primary">
            {lesson.title}
          </h1>
          <p className="font-thai text-ink-soft mt-3">{lesson.summary}</p>
        </header>
      )}

      {error && (
        <div className="text-accent-maroon font-thai">{error}</div>
      )}

      {!error && content === null && (
        <div className="text-ink-soft font-thai italic">กำลังโหลด…</div>
      )}

      {content && (
        <div className="lesson-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
      )}

      <nav className="mt-12 pt-6 border-t border-divider flex justify-between gap-4 font-thai text-sm">
        {prev ? (
          <a href={`#/lesson/${prev.id}`} className="text-ink-soft hover:text-accent-maroon flex-1">
            <span className="block text-xs uppercase tracking-wider text-accent-saffron">บทก่อนหน้า</span>
            <span>← บทที่ {prev.id} {prev.title}</span>
          </a>
        ) : <span className="flex-1" />}
        {next ? (
          <a href={`#/lesson/${next.id}`} className="text-ink-soft hover:text-accent-maroon flex-1 text-right">
            <span className="block text-xs uppercase tracking-wider text-accent-saffron">บทถัดไป</span>
            <span>บทที่ {next.id} {next.title} →</span>
          </a>
        ) : <span className="flex-1" />}
      </nav>
    </article>
  )
}
