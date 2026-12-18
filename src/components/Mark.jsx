// 간판의 하트 꽃 로고를 그린 마크
export default function Mark({ size = 28, className = '' }) {
  return (
    <svg className={`mark ${className}`} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 19.5c-4.6-3-8-6-8-9.6C12 7.2 14 5.5 16.2 5.5c1.7 0 3 .9 3.8 2.3.8-1.4 2.1-2.3 3.8-2.3 2.2 0 4.2 1.7 4.2 4.4 0 3.6-3.4 6.6-8 9.6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M20 19.5V35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 30c-2.2-2.6-5-3.4-8.5-3M20 30c2.2-2.6 5-3.4 8.5-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
