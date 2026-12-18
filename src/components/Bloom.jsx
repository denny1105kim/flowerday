import { useId } from 'react'

// 사진이 아직 없을 때 쓰는 꽃 일러스트입니다.
// 실제 사진(image)이 생기면 PhotoOrBloom이 사진을 대신 보여줍니다.

const PALETTES = {
  rose: { bg: '#F2DFD7', bg2: '#FAF0EA', a: '#D7897A', a2: '#F1C3B6', b: '#EFC0B3', b2: '#FBE6DF', c: '#F6E6C2', leaf: '#8FA382', leaf2: '#B9C8A8', shade: '#B4675A' },
  butter: { bg: '#F2E7C9', bg2: '#FBF5E4', a: '#E5B651', a2: '#F7DC97', b: '#F4D88F', b2: '#FFF3D2', c: '#FFF9EC', leaf: '#8AA07A', leaf2: '#BACAA4', shade: '#BF9434' },
  sage: { bg: '#DFE5D7', bg2: '#F1F4EC', a: '#F7F4EE', a2: '#FFFFFF', b: '#C5D0B7', b2: '#E6ECDD', c: '#EED8A0', leaf: '#768C6A', leaf2: '#A8B999', shade: '#D4CCBA' },
  lilac: { bg: '#E4DDEC', bg2: '#F4F0F8', a: '#AF98CB', a2: '#D9CBEA', b: '#DED0EC', b2: '#F5EEFB', c: '#F4E4B2', leaf: '#889A80', leaf2: '#B7C4AE', shade: '#8A74A6' },
  terra: { bg: '#EFD9CB', bg2: '#F9EDE5', a: '#C4705A', a2: '#E7A68F', b: '#E9AE95', b2: '#F8DCCD', c: '#F5E1C2', leaf: '#86966F', leaf2: '#B4C09D', shade: '#9E5440' },
  white: { bg: '#ECE7DE', bg2: '#F8F5EF', a: '#FCFAF5', a2: '#FFFFFF', b: '#E8E0D1', b2: '#F6F1E8', c: '#EDD196', leaf: '#86997A', leaf2: '#B5C3A8', shade: '#D2C8B6' },
}

// 끝이 살짝 뾰족한 유기적인 꽃잎
const petalPath = (r) =>
  `M0 0 C ${r * 0.42} ${-r * 0.18}, ${r * 0.5} ${-r * 0.78}, 0 ${-r} C ${-r * 0.5} ${-r * 0.78}, ${-r * 0.42} ${-r * 0.18}, 0 0Z`

function Daisy({ x, y, r, count = 8, fill, center, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={petalPath(r)} fill={fill} transform={`rotate(${(360 / count) * i})`} />
      ))}
      <circle r={r * 0.24} fill={center} />
      <circle r={r * 0.24} fill="none" stroke="rgba(0,0,0,.06)" strokeWidth="2" />
    </g>
  )
}

// 겹겹이 쌓인 장미/라넌큘러스
function Ranunculus({ x, y, r, fill, light, shade }) {
  const rings = [1, 0.8, 0.6, 0.42, 0.26]
  return (
    <g transform={`translate(${x} ${y})`}>
      {rings.map((k, i) => (
        <g key={i} transform={`rotate(${i * 37})`}>
          {Array.from({ length: 5 }, (_, j) => (
            <ellipse
              key={j}
              cx="0"
              cy={-r * k * 0.38}
              rx={r * k * 0.62}
              ry={r * k * 0.6}
              fill={i % 2 ? light : fill}
              transform={`rotate(${j * 72})`}
              opacity={0.92}
            />
          ))}
        </g>
      ))}
      <circle r={r * 0.14} fill={shade} opacity="0.55" />
    </g>
  )
}

function Tulip({ x, y, r, fill, light, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M${-r * 0.95} ${-r * 0.3} C ${-r} ${r * 0.9}, ${r} ${r * 0.9}, ${r * 0.95} ${-r * 0.3} C ${r * 0.6} ${-r * 0.1}, ${r * 0.3} ${-r * 0.5}, 0 ${-r * 0.95} C ${-r * 0.3} ${-r * 0.5}, ${-r * 0.6} ${-r * 0.1}, ${-r * 0.95} ${-r * 0.3}Z`} fill={fill} />
      <path d={`M${-r * 0.15} ${-r * 0.6} C ${-r * 0.5} ${0}, ${-r * 0.3} ${r * 0.6}, 0 ${r * 0.68} C ${r * 0.4} ${r * 0.5}, ${r * 0.5} ${0}, ${r * 0.15} ${-r * 0.6}Z`} fill={light} opacity="0.7" />
    </g>
  )
}

// 작은 꽃송이가 모인 가지 (스토크, 왁스플라워 느낌)
function Sprig({ x, y, len, rotate, fill, stem }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0 Q ${len * 0.08} ${-len * 0.5} 0 ${-len}`} stroke={stem} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const t = 0.35 + i * 0.12
        const side = i % 2 ? 1 : -1
        return <circle key={i} cx={side * (6 - i * 0.5)} cy={-len * t} r={7 - i * 0.6} fill={fill} />
      })}
    </g>
  )
}

function Leaf({ x, y, len, rotate, fill, vein }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0 C ${len * 0.42} ${-len * 0.3}, ${len * 0.3} ${-len * 0.8}, 0 ${-len} C ${-len * 0.3} ${-len * 0.8}, ${-len * 0.42} ${-len * 0.3}, 0 0Z`} fill={fill} />
      <path d={`M0 ${-len * 0.05} Q ${len * 0.04} ${-len * 0.5} 0 ${-len * 0.92}`} stroke={vein} strokeWidth="1.5" fill="none" opacity="0.6" />
    </g>
  )
}

function Eucalyptus({ x, y, len, rotate, fill, stem }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0 Q ${-len * 0.1} ${-len * 0.5} 0 ${-len}`} stroke={stem} strokeWidth="2" fill="none" />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <circle cx={-11} cy={-len * (0.2 + i * 0.17)} r={10 - i} fill={fill} />
          <circle cx={11} cy={-len * (0.28 + i * 0.17)} r={9.5 - i} fill={fill} />
        </g>
      ))}
    </g>
  )
}

export function Bloom({ palette = 'rose', variant = 0, className = '' }) {
  const p = PALETTES[palette] ?? PALETTES.rose
  const v = variant % 3
  const uid = useId().replace(/:/g, '')
  const g = (n) => `url(#${n}-${uid})`

  return (
    <svg className={`bloom ${className}`} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
      <defs>
        <radialGradient id={`bg-${uid}`} cx="50%" cy="35%" r="75%">
          <stop offset="0" stopColor={p.bg2} />
          <stop offset="1" stopColor={p.bg} />
        </radialGradient>
        <radialGradient id={`pa-${uid}`} cx="50%" cy="55%" r="65%">
          <stop offset="0" stopColor={p.a2} />
          <stop offset="1" stopColor={p.a} />
        </radialGradient>
        <radialGradient id={`pb-${uid}`} cx="50%" cy="55%" r="65%">
          <stop offset="0" stopColor={p.b2} />
          <stop offset="1" stopColor={p.b} />
        </radialGradient>
        <linearGradient id={`lf-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={p.leaf} />
          <stop offset="1" stopColor={p.leaf2} />
        </linearGradient>
        <filter id={`grain-${uid}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0.09 0" />
        </filter>
        <filter id={`soft-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor={p.shade} floodOpacity="0.18" />
        </filter>
      </defs>

      <rect width="400" height="500" fill={g('bg')} />
      <ellipse cx={v === 1 ? 110 : 290} cy={v === 2 ? 400 : 110} rx="170" ry="160" fill="#fff" opacity="0.3" />
      <ellipse cx="200" cy="520" rx="220" ry="70" fill={p.shade} opacity="0.07" />

      <g transform="translate(200 330) scale(1.18) translate(-200 -330)">
      {/* 줄기 */}
      <g stroke={p.leaf} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.9">
        <path d="M200 520 Q196 380 150 250" />
        <path d="M200 520 Q206 360 252 222" />
        <path d="M200 520 Q200 380 202 190" />
        <path d="M200 520 Q190 410 110 330" />
        <path d="M200 520 Q214 410 298 322" />
      </g>

      <g filter={g('soft')}>
        <Leaf x={176} y={392} len={96} rotate={-44} fill={g('lf')} vein={p.leaf} />
        <Leaf x={224} y={380} len={90} rotate={40} fill={g('lf')} vein={p.leaf} />
        <Leaf x={198} y={440} len={70} rotate={-6} fill={g('lf')} vein={p.leaf} />

        {v === 0 && (
          <>
            <Eucalyptus x={160} y={330} len={150} rotate={-52} fill={p.leaf2} stem={p.leaf} />
            <Sprig x={246} y={300} len={130} rotate={36} fill={p.b} stem={p.leaf} />
            <Ranunculus x={150} y={248} r={56} fill={g('pa')} light={p.a2} shade={p.shade} />
            <Daisy x={256} y={216} r={56} count={9} fill={g('pb')} center={p.c} rotate={12} />
            <Ranunculus x={206} y={178} r={40} fill={g('pb')} light={p.b2} shade={p.a} />
            <Daisy x={108} y={334} r={34} count={7} fill={p.c} center={p.a} />
            <Tulip x={300} y={318} r={32} fill={g('pa')} light={p.a2} rotate={20} />
          </>
        )}
        {v === 1 && (
          <>
            <Eucalyptus x={238} y={330} len={150} rotate={50} fill={p.leaf2} stem={p.leaf} />
            <Sprig x={170} y={300} len={140} rotate={-30} fill={p.b2} stem={p.leaf} />
            <Tulip x={148} y={252} r={44} fill={g('pa')} light={p.a2} rotate={-16} />
            <Tulip x={256} y={222} r={46} fill={g('pb')} light={p.b2} rotate={14} />
            <Tulip x={202} y={186} r={42} fill={g('pa')} light={p.a2} />
            <Daisy x={110} y={336} r={30} count={6} fill={p.c} center={p.a} />
            <Ranunculus x={300} y={322} r={32} fill={g('pb')} light={p.b2} shade={p.a} />
          </>
        )}
        {v === 2 && (
          <>
            <Sprig x={170} y={300} len={150} rotate={-40} fill={p.b} stem={p.leaf} />
            <Eucalyptus x={236} y={320} len={140} rotate={44} fill={p.leaf2} stem={p.leaf} />
            <Daisy x={150} y={252} r={60} count={11} fill={g('pa')} center={p.c} />
            <Daisy x={258} y={218} r={50} count={10} fill={g('pb')} center={p.shade} rotate={20} />
            <Ranunculus x={206} y={176} r={38} fill={p.c} light="#fff" shade={p.b} />
            <Daisy x={106} y={338} r={30} count={8} fill={g('pb')} center={p.c} />
            <Ranunculus x={300} y={324} r={34} fill={g('pa')} light={p.a2} shade={p.shade} />
          </>
        )}
      </g>
      </g>

      <rect width="400" height="500" filter={g('grain')} opacity="0.9" />
    </svg>
  )
}

export function PhotoOrBloom({ image, alt = '', palette, variant, className = '' }) {
  if (image) return <img className={`photo ${className}`} src={image} alt={alt} loading="lazy" />
  return <Bloom palette={palette} variant={variant} className={className} />
}
