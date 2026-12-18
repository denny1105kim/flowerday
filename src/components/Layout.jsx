import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { shop } from '../data.js'
import Mark from './Mark.jsx'

const NAV = [
  { to: '/#collection', label: '꽃 고르기', en: 'Collection' },
  { to: '/works', label: '소식', en: 'Works' },
  { to: '/story', label: '이야기', en: 'Story' },
  { to: '/#visit', label: '오시는 길', en: 'Visit' },
]

const tel = `tel:${shop.phone.replaceAll('-', '')}`

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${shop.name} 홈`}>
      <Mark className="logo-mark" size={26} />
      <span className="logo-ko">{shop.name}</span>
      <span className="logo-en">{shop.nameEn}</span>
    </Link>
  )
}

// 페이지를 옮기면 맨 위로, /#visit 처럼 해시가 있으면 그 섹션으로 스크롤하고,
// .reveal 요소가 화면에 들어오면 부드럽게 나타나게 합니다.
function PageEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header-inner">
        <Logo />
        <nav className="nav" aria-label="주요 메뉴">
          {NAV.map((item) =>
            item.to.includes('#') ? (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ) : (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ),
          )}
          <Link className="btn btn-dark btn-sm" to="/works">
            의뢰하기
          </Link>
        </nav>
        <button className="menu-btn" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>

      <div className="sheet" aria-hidden={!open}>
        <nav className="sheet-nav">
          {NAV.map((item, i) => (
            <Link key={item.to} to={item.to} onClick={close} style={{ '--i': i }}>
              <span>{item.label}</span>
              <em>{item.en}</em>
            </Link>
          ))}
        </nav>
        <div className="sheet-foot">
          <a className="btn btn-dark" href={tel}>
            전화 주문 {shop.phone}
          </a>
          <p>
            {shop.hours[0].label} {shop.hours[0].value} · {shop.hours[2].label} {shop.hours[2].value}
          </p>
        </div>
      </div>
    </header>
  )
}

// 폰에서만 보이는 하단 고정 버튼. 작품 상세에서는 자체 버튼을 쓰므로 숨깁니다.
function MobileBar() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/works/')) return null
  return (
    <div className="mobile-bar">
      <a className="btn btn-line" href={tel}>
        전화
      </a>
      <Link className="btn btn-dark" to="/works">
        작품 보고 의뢰하기
      </Link>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <p className="footer-tagline">
            오늘을
            <br />
            꽃 피우는 날.
          </p>
          <div className="footer-cols">
            <div>
              <h4>방문</h4>
              <p>{shop.address}</p>
              <p>
                <a href={tel}>{shop.phone}</a>
              </p>
            </div>
            <div>
              <h4>영업시간</h4>
              {shop.hours.map((h) => (
                <p key={h.label}>
                  {h.label} {h.value}
                </p>
              ))}
            </div>
            <div>
              <h4>둘러보기</h4>
              <p>
                <Link to="/works">소식 · 작품</Link>
              </p>
              <p>
                <Link to="/story">이야기</Link>
              </p>
              <p>
                <Link to="/#visit">오시는 길</Link>
              </p>
              {shop.instagram && (
                <p>
                  <a href={`https://instagram.com/${shop.instagram}`} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
        <p className="footer-mark" aria-hidden="true">
          Flower Day
        </p>
        <div className="footer-bottom">
          <Logo />
          <p>
            대표 {shop.owner} · {shop.address} · © {new Date().getFullYear()} {shop.nameEn}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <PageEffects />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
