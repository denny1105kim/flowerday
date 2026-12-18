import { useState } from 'react'
import { SectionHead, WorkCard } from '../components/Cards.jsx'
import { works } from '../data.js'

export default function Works() {
  const categories = ['전체', ...new Set(works.map((w) => w.category))]
  const [cat, setCat] = useState('전체')
  const list = cat === '전체' ? works : works.filter((w) => w.category === cat)

  return (
    <section className="section page-top container">
      <SectionHead
        en="News · Works"
        title="꽃 날 소식"
        desc="꽃 날에서 만든 꽃들이에요. 같은 꽃을 원하시면 작품을 눌러 의뢰해 주세요."
      />
      <div className="chips filter" role="tablist">
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'is-on' : ''}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid-3 works-grid">
        {list.map((w) => (
          <WorkCard key={w.id} work={w} />
        ))}
      </div>
    </section>
  )
}
