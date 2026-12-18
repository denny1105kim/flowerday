import { shop, mapLinks } from '../data.js'
import Mark from './Mark.jsx'
import Branch from './Branch.jsx'

const tel = `tel:${shop.phone.replaceAll('-', '')}`

// 명함 디자인(세이지 그린 이중 테두리, 꽃가지, 자두색 글씨)을 옮겨 온 약도 카드
export default function MapCard() {
  return (
    <div className="mapcard">
      <div className="mapcard-frame">
        <Branch className="mapcard-branch" />
        <div className="mapcard-head">
          <p className="mapcard-name">
            꽃날 <em>flower day</em>
          </p>
          <span className="mapcard-rule" aria-hidden="true" />
        </div>

        <a className="mapcard-map" href={mapLinks.naver} target="_blank" rel="noreferrer" aria-label="네이버 지도에서 꽃날 위치 보기">
          <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="200" fill="#f3eee4" />
            <path d="M0 150 C 80 140, 140 170, 220 150 S 330 120, 360 130 L 360 200 L 0 200Z" fill="#dfe8dd" />
            <circle cx="300" cy="50" r="38" fill="#e3ead9" />
            <g stroke="#fffdf8" strokeLinecap="round" fill="none">
              <path d="M-10 70 C 90 80, 200 60, 370 90" strokeWidth="16" />
              <path d="M120 -10 C 130 60, 150 120, 140 210" strokeWidth="12" />
              <path d="M240 -10 C 230 70, 250 140, 280 210" strokeWidth="8" />
              <path d="M0 130 C 60 120, 120 125, 200 115" strokeWidth="6" />
            </g>
            <g stroke="#e4dacb" strokeLinecap="round" fill="none" strokeDasharray="1 7" strokeWidth="2">
              <path d="M-10 70 C 90 80, 200 60, 370 90" />
            </g>
            <text x="300" y="100" fontSize="10" fill="#8f8378" fontFamily="Pretendard Variable, sans-serif" transform="rotate(5 300 100)">
              중마청룡길
            </text>
            <circle cx="190" cy="104" r="34" fill="#9c4a6e" opacity="0.1" />
            <circle cx="190" cy="104" r="20" fill="#9c4a6e" opacity="0.14" />
          </svg>
          <span className="mapcard-pin">
            <Mark size={22} />
          </span>
          <span className="mapcard-tag">꽃날</span>
          <span className="mapcard-open">지도에서 보기 ↗</span>
        </a>

        <ul className="mapcard-info">
          <li>
            <PinIcon />
            <span>{shop.address}</span>
          </li>
          <li>
            <PhoneIcon />
            <a href={tel}>{shop.phone}</a>
          </li>
          <li>
            <ClockIcon />
            <span>
              {shop.hours.map((h) => (
                <span key={h.label} className="mapcard-hour">
                  {h.label} {h.value}
                </span>
              ))}
            </span>
          </li>
        </ul>

        <div className="mapcard-actions">
          <a className="btn btn-dark" href={tel}>
            전화하기
          </a>
          <a className="btn btn-line" href={mapLinks.naver} target="_blank" rel="noreferrer">
            네이버 지도
          </a>
          <a className="btn btn-line" href={mapLinks.kakao} target="_blank" rel="noreferrer">
            카카오맵
          </a>
        </div>
        <Leaves className="mapcard-leaves tr" />
        <Leaves className="mapcard-leaves br" />
      </div>
    </div>
  )
}

function Leaves({ className }) {
  return (
    <svg className={className} viewBox="0 0 60 24" fill="none" aria-hidden="true">
      <path d="M2 14 C 20 14, 40 12, 58 8" stroke="#7d9670" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M22 13 C 18 4, 8 4, 6 8 C 10 14, 18 15, 22 13Z" fill="#9db48f" />
      <path d="M34 12 C 36 3, 46 2, 48 6 C 44 12, 38 14, 34 12Z" fill="#9db48f" />
      <path d="M30 13 C 26 20, 16 22, 14 18 C 18 13, 26 12, 30 13Z" fill="#8aa47c" />
    </svg>
  )
}
const iconProps = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 3.5h3.2l1.6 4.2-2.2 1.4a11 11 0 0 0 5.3 5.3l1.4-2.2 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5C9.4 19 5 14.6 4.5 6.2A2.5 2.5 0 0 1 5 3.5Z" />
  </svg>
)
const ClockIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)
