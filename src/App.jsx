import { useState } from 'react'
import { Bloom, PhotoOrBloom } from './components/Bloom.jsx'
import { shop, collections, posts } from './data.js'

const NAV = [
  { href: '#collection', label: '꽃 고르기' },
  { href: '#journal', label: '소식' },
  { href: '#story', label: '이야기' },
  { href: '#visit', label: '오시는 길' },
]

function Logo() {
  return (
    <a href="#top" className="logo" aria-label={`${shop.name} 홈`}>
      <span className="logo-ko">{shop.name}</span>
      <span className="logo-en">{shop.nameEn}</span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="주요 메뉴">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="btn btn-dark btn-sm nav-cta" href="#visit" onClick={() => setOpen(false)}>
            주문 문의
          </a>
        </nav>
        <button className="menu-btn" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Seasonal Flower Studio</p>
        <h1>
          오늘을
          <br />
          꽃 피우는 <em>날</em>
        </h1>
        <p className="lead">{shop.intro}</p>
        <div className="hero-actions">
          <a className="btn btn-dark" href="#collection">
            꽃 고르기
          </a>
          <a className="btn btn-line" href="#visit">
            전화 주문 {shop.phone}
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-main">
          <Bloom palette="rose" variant={0} />
        </div>
        <div className="hero-badge">
          <span>Today’s</span>
          <strong>겨울 라넌큘러스</strong>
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

function SectionHead({ en, title, desc, action }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">{en}</p>
        <h2>{title}</h2>
        {desc && <p className="section-desc">{desc}</p>}
      </div>
      {action}
    </div>
  )
}

function Collection() {
  return (
    <section className="section container" id="collection">
      <SectionHead en="Collection" title="어떤 꽃을 찾으세요?" desc="모든 꽃은 그날 들어온 꽃으로 만들어 사진과 조금씩 다를 수 있어요." />
      <div className="grid-4">
        {collections.map((c) => (
          <a key={c.id} className="card" href="#visit">
            <div className="card-media">
              <PhotoOrBloom image={c.image} alt={c.title} palette={c.palette} variant={c.variant} />
            </div>
            <div className="card-body">
              <p className="card-en">{c.en}</p>
              <h3>{c.title}</h3>
              <p className="card-desc">{c.desc}</p>
              <p className="card-price">{c.price}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function Journal() {
  const [first, ...rest] = posts
  return (
    <section className="section journal-wrap" id="journal">
      <div className="container">
        <SectionHead
          en="Journal"
          title="꽃 날 소식"
          desc="이번 주 들어온 꽃, 클래스, 작업 이야기를 전해요."
          action={
            <a className="link-more" href="#journal">
              전체 보기 →
            </a>
          }
        />
        <div className="journal">
          <article className="post post-feature">
            <div className="post-media">
              <PhotoOrBloom image={first.image} alt={first.title} palette={first.palette} variant={first.variant} />
            </div>
            <div className="post-body">
              <p className="post-meta">
                <span className="tag">{first.tag}</span>
                {first.date}
              </p>
              <h3>{first.title}</h3>
              <p>{first.excerpt}</p>
              <p className="keywords">
                {first.keywords.map((k) => (
                  <span key={k}>#{k}</span>
                ))}
              </p>
            </div>
          </article>
          <div className="post-list">
            {rest.map((p) => (
              <article key={p.id} className="post post-row">
                <div className="post-media">
                  <PhotoOrBloom image={p.image} alt={p.title} palette={p.palette} variant={p.variant} />
                </div>
                <div className="post-body">
                  <p className="post-meta">
                    <span className="tag">{p.tag}</span>
                    {p.date}
                  </p>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="section container story" id="story">
      <div className="story-visual">
        <Bloom palette="terra" variant={2} />
      </div>
      <div className="story-copy">
        <p className="eyebrow">Our Story</p>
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

function Visit() {
  return (
    <section className="section container" id="visit">
      <div className="visit">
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
            <a className="btn btn-line" href="#visit">
              인스타그램 DM {shop.instagram}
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

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <p>
          {shop.address} · {shop.phone} · {shop.instagram}
        </p>
        <p className="copy">© {new Date().getFullYear()} {shop.nameEn}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PromiseStrip />
        <Collection />
        <Journal />
        <Story />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
