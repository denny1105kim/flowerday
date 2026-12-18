// 명함 왼쪽의 꽃가지 장식을 닮은 일러스트
function Blossom({ x, y, r = 22, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d={`M0 0 C ${r * 0.55} ${-r * 0.2}, ${r * 0.62} ${-r * 0.85}, ${r * 0.12} ${-r} Q 0 ${-r * 0.88} ${-r * 0.12} ${-r} C ${-r * 0.62} ${-r * 0.85}, ${-r * 0.55} ${-r * 0.2}, 0 0Z`}
          fill="url(#br-petal)"
          stroke="#d987a6"
          strokeWidth="0.8"
        />
      ))}
      <circle r={r * 0.22} fill="#f3cf6b" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.34} cy={Math.sin((a * Math.PI) / 180) * r * 0.34} r="1.3" fill="#e2a83c" />
      ))}
    </g>
  )
}

function Leaf({ x, y, len = 34, rotate }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0 C ${len * 0.4} ${-len * 0.25}, ${len * 0.32} ${-len * 0.8}, 0 ${-len} C ${-len * 0.32} ${-len * 0.8}, ${-len * 0.4} ${-len * 0.25}, 0 0Z`} fill="#9db48f" />
      <path d={`M0 0 Q ${len * 0.05} ${-len * 0.5} 0 ${-len * 0.95}`} stroke="#7d9670" strokeWidth="1" fill="none" />
    </g>
  )
}

export default function Branch({ className = '' }) {
  return (
    <svg className={`branch ${className}`} viewBox="0 0 200 360" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="br-petal" cx="50%" cy="80%" r="80%">
          <stop offset="0" stopColor="#fbe1ea" />
          <stop offset="1" stopColor="#ec9fbc" />
        </radialGradient>
        <radialGradient id="br-rose" cx="45%" cy="40%" r="70%">
          <stop offset="0" stopColor="#e27fa3" />
          <stop offset="1" stopColor="#a8325f" />
        </radialGradient>
        <radialGradient id="br-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f6d9e3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f6d9e3" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="220" rx="80" ry="140" fill="url(#br-glow)" />
      <path d="M30 355 C 60 260, 90 180, 160 60" stroke="#5f7552" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M62 250 C 90 238, 115 240, 130 252" stroke="#5f7552" strokeWidth="2" strokeLinecap="round" />
      <path d="M95 160 C 80 150, 60 145, 45 150" stroke="#5f7552" strokeWidth="2" strokeLinecap="round" />
      <Leaf x={112} y={120} rotate={20} />
      <Leaf x={70} y={250} len={30} rotate={-70} />
      <Leaf x={100} y={232} len={30} rotate={-30} />
      <Leaf x={118} y={250} len={26} rotate={60} />
      <Blossom x={165} y={55} r={24} rotate={10} />
      <Blossom x={45} y={148} r={22} rotate={-12} />
      <ellipse cx="128" cy="252" rx="6" ry="9" fill="#e98fb0" transform="rotate(30 128 252)" />
      <ellipse cx="96" cy="165" rx="5" ry="8" fill="#e98fb0" transform="rotate(-40 96 165)" />
      {/* 보라 수국 */}
      <g>
        {Array.from({ length: 26 }, (_, i) => {
          const a = i * 2.39996
          const rr = Math.sqrt(i + 0.5)
          return <circle key={i} cx={80 + Math.cos(a) * rr * 4.4} cy={300 + Math.sin(a) * rr * 2.9} r="3.3" fill={i % 3 ? '#9a74c9' : '#b99ae0'} stroke="#7d58ad" strokeWidth="0.5" />
        })}
      </g>
      {/* 장미 */}
      <g transform="translate(38 330)">
        <circle r="26" fill="url(#br-rose)" />
        <path d="M-14 -4 C -10 -16, 10 -18, 14 -6 C 8 -12, -6 -12, -14 -4Z M-18 6 C -12 -6, 12 -8, 18 4 C 10 -2, -8 -2, -18 6Z M-10 -10 C -4 -18, 6 -16, 8 -8 C 2 -12, -4 -12, -10 -10Z" fill="#8c2450" opacity="0.55" />
        <circle r="6" fill="#8c2450" opacity="0.5" />
      </g>
      <Blossom x={88} y={336} r={17} rotate={30} />
      {/* 안개꽃 */}
      {[
        [140, 140],
        [150, 128],
        [132, 132],
        [52, 298],
        [44, 288],
        [60, 286],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.6" fill="#fff" stroke="#c9c2b8" strokeWidth="0.8" />
      ))}
    </svg>
  )
}
