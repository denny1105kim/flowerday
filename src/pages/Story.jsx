import { useMemo, useState } from 'react'
import { StoryCard } from '../components/Cards.jsx'
import { stories } from '../data.js'
import { countComments } from '../lib/comments.js'

export default function Story() {
  const categories = ['전체', ...new Set(stories.map((s) => s.category))]
  const [cat, setCat] = useState('전체')
  const counts = useMemo(() => Object.fromEntries(stories.map((s) => [s.slug, countComments(s.slug)])), [])
  const list = cat === '전체' ? stories : stories.filter((s) => s.category === cat)
  const [first, ...rest] = list

  return (
    <section className="section page-top container">
      <header className="blog-head">
        <p className="eyebrow">Story</p>
        <h1>꽃 날 이야기</h1>
        <p className="section-desc">꽃집에서 보낸 하루와 꽃 이야기를 천천히 적어요.</p>
        <div className="chips filter center">
          {categories.map((c) => (
            <button key={c} className={`chip ${cat === c ? 'is-on' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </header>

      {first && <StoryCard story={first} commentCount={counts[first.slug]} large />}
      <div className="grid-3 story-grid">
        {rest.map((s) => (
          <StoryCard key={s.slug} story={s} commentCount={counts[s.slug]} />
        ))}
      </div>
    </section>
  )
}
