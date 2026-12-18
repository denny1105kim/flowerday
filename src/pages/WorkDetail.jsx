import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PhotoOrBloom } from '../components/Bloom.jsx'
import { WorkCard } from '../components/Cards.jsx'
import RequestModal from '../components/RequestModal.jsx'
import { works, formatDate } from '../data.js'
import NotFound from './NotFound.jsx'

export default function WorkDetail() {
  const { id } = useParams()
  const work = works.find((w) => w.id === id)
  const [open, setOpen] = useState(false)
  if (!work) return <NotFound />

  const others = works.filter((w) => w.id !== id).slice(0, 3)

  return (
    <>
      <section className="page-top container work-detail">
        <div className="work-detail-media">
          <PhotoOrBloom image={work.image} alt={work.title} palette={work.palette} variant={work.variant} />
        </div>
        <div className="work-detail-info">
          <Link to="/works" className="back">
            ← 소식 목록
          </Link>
          <p className="post-meta">
            <span className="tag">{work.category}</span>
            {formatDate(work.date)}
          </p>
          <h1>{work.title}</h1>
          <div className="work-text">
            {work.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="spec">
            <div>
              <dt>사용한 꽃</dt>
              <dd>{work.flowers.join(', ')}</dd>
            </div>
            <div>
              <dt>크기</dt>
              <dd>{work.size}</dd>
            </div>
            <div>
              <dt>가격</dt>
              <dd className="spec-price">{work.price}</dd>
            </div>
          </dl>
          <div className="order-box">
            <div>
              <strong>이 꽃이 마음에 드세요?</strong>
              <p>같은 구성으로, 원하는 날짜에 만들어 드려요. 색이나 크기도 바꿀 수 있어요.</p>
            </div>
            <button className="btn btn-dark" onClick={() => setOpen(true)}>
              같은 꽃으로 의뢰하기
            </button>
          </div>
          <p className="keywords">
            {work.keywords.map((k) => (
              <span key={k}>#{k}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="section container">
        <h2 className="sub-title">다른 작품도 둘러보세요</h2>
        <div className="grid-3 rail">
          {others.map((w) => (
            <WorkCard key={w.id} work={w} />
          ))}
        </div>
      </section>

      <div className="mobile-bar">
        <div className="mobile-bar-price">
          <span>{work.category}</span>
          <strong>{work.price}</strong>
        </div>
        <button className="btn btn-dark" onClick={() => setOpen(true)}>
          같은 꽃으로 의뢰하기
        </button>
      </div>

      {open && <RequestModal work={work} onClose={() => setOpen(false)} />}
    </>
  )
}
