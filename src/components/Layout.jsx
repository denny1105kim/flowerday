import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { shop } from '../data.js'

const NAV = [
  { to: '/#collection', label: '꽃 고르기' },
  { to: '/works', label: '소식' },
  { to: '/story', label: '이야기' },
  { to: '/#visit', label: '오시는 길' },
]

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${shop.name} 홈`}>
      <span className="logo-ko">{shop.name}</span>
      <span className="logo-en">{shop.nameEn}</span>
    </Link>
  )
}

// 페이지를 옮기면 맨 위로, /#visit 처럼 해시가 있으면 그 섹션으로 스크롤합니다.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="주요 메뉴">
          {NAV.map((item) =>
            item.to.includes('#') ? (
              <Link key={item.to} to={item.to} onClick={close}>
                {item.label}
              </Link>
            ) : (
              <NavLink key={item.to} to={item.to} onClick={close}>
                {item.label}
              </NavLink>
            ),
          )}
          <Link className="btn btn-dark btn-sm nav-cta" to="/#visit" onClick={close}>
            주문 문의
          </Link>
        </nav>
        <button className="menu-btn" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <p>
          {shop.address} · {shop.phone} · @{shop.instagram}
        </p>
        <p className="copy">© {new Date().getFullYear()} {shop.nameEn}</p>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
