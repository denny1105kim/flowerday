import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Bloom, PhotoOrBloom } from '../components/Bloom.jsx'
import { SectionHead, WorkCard, StoryCard } from '../components/Cards.jsx'
import { shop, collections, works, stories } from '../data.js'
import { countComments } from '../lib/comments.js'

function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy rise">
        <p className="eyebrow">Seasonal Flower Studio</p>
        <h1>
          오늘을
          <br />
          꽃 피우는 <em>날</em>
        </h1>
        <p className="lead">{shop.intro}</p>
        <div className="hero-actions">
          <Link className="btn btn-dark" to="/works">
            작품 보고 의뢰하기
          </Link>
          <a className="btn btn-line" href={`tel:${shop.phone.replaceAll('-', '')}`}>
            전화 주문
          </a>
        </div>
        <div className="hero-meta">
          <div>
            <strong>매일 아침</strong>
            <span>제철 꽃 입고</span>
          </div>
          <div>
            <strong>당일</strong>
            <span>픽업 · 퀵 배송</span>
          </div>
          <div>
            <strong>1:1</strong>
            <span>맞춤 제작 상담</span>
          </div>
        </div>
      </div>
      <div className="hero-visual rise rise-2">
        <div className="hero-main">
          <Bloom palette="rose" variant={0} />
        </div>
        <div className="hero-badge">
          <div className="hero-badge-dot">
            <Bloom palette="white" variant={2} />
          </div>
          <div>
            <span>Today’s flower</span>
            <strong>겨울 라넌큘러스</strong>
          </div>
        </div>
        <div className="hero-sub">
          <Bloom palette="butter" variant={1} />
        </div>
      </div>
    </section>
  )
}

function PromiseStrip() {
  const items = ['당일 픽업 · 퀵 배송', '매일 아침 들여오는 제철 꽃', '메시지 카드 무료', '기념일 맞춤 제작']
  return (
    <div className="promise">
      <div className="promise-track">
        {[...items, ...items].map((t, i) => (
          <span key={i}>
            {t}
            <i aria-hidden="true">✿</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function Collection() {
  return (
    <section className="section container" id="collection">
      <SectionHead en="Collection" title="어떤 꽃을 찾으세요?" desc="모든 꽃은 그날 들어온 꽃으로 만들어 사진과 조금씩 다를 수 있어요." />
      <div className="grid-4 rail">
        {collections.map((c) => (
          <Link key={c.id} className="card reveal" to="/works">
            <div className="card-media">
              <PhotoOrBloom image={c.image} alt={c.title} palette={c.palette} variant={c.variant} />
            </div>
            <div className="card-body">
              <p className="card-en">{c.en}</p>
              <h3>{c.title}</h3>
              <p className="card-desc">{c.desc}</p>
              <p className="card-price">{c.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function WorksPreview() {
  return (
    <section className="section tinted">
      <div className="container">
        <SectionHead
          en="News · Works"
          title="꽃 날 소식"
          desc="최근에 만든 꽃이에요. 마음에 드는 꽃이 있으면 같은 꽃으로 의뢰해 주세요."
          action={
            <Link className="link-more" to="/works">
              작품 전체 보기 →
            </Link>
          }
        />
        <div className="grid-3 rail">
          {works.slice(0, 3).map((w) => (
            <WorkCard key={w.id} work={w} />
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section container about">
      <div className="about-visual reveal">
        <Bloom palette="terra" variant={2} />
      </div>
      <div className="about-copy reveal">
        <p className="eyebrow">About</p>
        <h2>
          꽃 한 다발로
          <br />
          평범한 하루가 특별해지도록
        </h2>
        <p>
          ‘꽃 날’은 꽃이 피는 날, 그리고 꽃을 건네는 날이라는 뜻을 담았어요. 거창한 날이 아니어도 괜찮아요.
          고마운 사람에게, 혹은 나에게 건네는 작은 다발 하나가 오늘을 기억하게 만들어 주니까요.
        </p>
        <dl className="stats">
          <div>
            <dt>매일 아침</dt>
            <dd>꽃 시장에서 직접</dd>
          </div>
          <div>
            <dt>100%</dt>
            <dd>손으로 엮는 다발</dd>
          </div>
          <div>
            <dt>1:1</dt>
            <dd>상담 후 맞춤 제작</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function StoryPreview() {
  const counts = useMemo(() => Object.fromEntries(stories.map((s) => [s.slug, countComments(s.slug)])), [])
  return (
    <section className="section container">
      <SectionHead
        en="Story"
        title="꽃 날 이야기"
        desc="꽃집에서 보낸 하루, 꽃 관리법, 손님들과 나눈 이야기를 적어요."
        action={
          <Link className="link-more" to="/story">
            블로그 가기 →
          </Link>
        }
      />
      <div className="grid-3 rail">
        {stories.slice(0, 3).map((s) => (
          <StoryCard key={s.slug} story={s} commentCount={counts[s.slug]} />
        ))}
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section className="section container" id="visit">
      <div className="visit reveal">
        <div className="visit-info">
          <p className="eyebrow">Visit &amp; Order</p>
          <h2>꽃 날에 들러 주세요</h2>
          <p className="visit-address">{shop.address}</p>
          <ul className="hours">
            {shop.hours.map((h) => (
              <li key={h.label}>
                <span>{h.label}</span>
                <span>{h.value}</span>
              </li>
            ))}
          </ul>
          <div className="visit-actions">
            <a className="btn btn-dark" href={`tel:${shop.phone.replaceAll('-', '')}`}>
              전화로 주문하기
            </a>
            <a className="btn btn-line" href={`https://ig.me/m/${shop.instagram}`} target="_blank" rel="noreferrer">
              인스타그램 DM @{shop.instagram}
            </a>
          </div>
          <p className="note">꽃다발은 하루 전, 바구니와 대형 주문은 2–3일 전에 예약해 주시면 좋아요.</p>
        </div>
        <div className="map" role="img" aria-label="지도 자리">
          <div className="map-pin">
            <Bloom palette="rose" variant={2} />
          </div>
          <span className="map-label">지도는 가게 주소가 정해지면 연결할게요</span>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <PromiseStrip />
      <Collection />
      <WorksPreview />
      <About />
      <StoryPreview />
      <Visit />
    </>
  )
}
