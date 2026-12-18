// 사진이 아직 없을 때 쓰는 꽃 일러스트입니다.
// 실제 사진(image)이 생기면 PhotoOrBloom이 사진을 대신 보여줍니다.

function Petals({ x, y, r, count = 6, color, center, rotate = 0 }) {
  const petals = Array.from({ length: count }, (_, i) => (
    <ellipse
      key={i}
      cx="0"
      cy={-r * 0.62}
      rx={r * 0.38}
      ry={r * 0.62}
      fill={color}
      transform={`rotate(${(360 / count) * i})`}
    />
  ))
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {petals}
      <circle r={r * 0.26} fill={center} />
    </g>
  )
}

function Rose({ x, y, r, color, shade }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={color} />
      <circle r={r * 0.72} cx={r * 0.06} cy={-r * 0.04} fill={shade} opacity="0.55" />
      <circle r={r * 0.48} fill={color} />
      <circle r={r * 0.26} cx={-r * 0.04} fill={shade} opacity="0.7" />
    </g>
  )
}

function Tulip({ x, y, r, color, shade, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d={`M${-r} ${-r * 0.2} Q${-r} ${r} 0 ${r} Q${r} ${r} ${r} ${-r * 0.2} L${r * 0.5} ${-r * 0.9} L0 ${-r * 0.2} L${-r * 0.5} ${-r * 0.9} Z`}
        fill={color}
      />
      <path d={`M0 ${-r * 0.2} Q${r * 0.25} ${r * 0.5} 0 ${r}`} stroke={shade} strokeWidth={r * 0.08} fill="none" />
    </g>
  )
}

function Leaf({ x, y, len, rotate, color }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${rotate})`}
      d={`M0 0 Q${len * 0.35} ${-len * 0.5} 0 ${-len} Q${-len * 0.35} ${-len * 0.5} 0 0Z`}
      fill={color}
    />
  )
}

const PALETTES = {
  rose: { bg: '#F3E1DA', a: '#D98E7F', b: '#F0C2B5', c: '#F7E9C4', leaf: '#93A585', shade: '#B96A5C' },
  butter: { bg: '#F4EBCF', a: '#E9BE5A', b: '#F6DD9A', c: '#FFF8E6', leaf: '#8EA27D', shade: '#C79B38' },
  sage: { bg: '#E3E8DC', a: '#F4F1EA', b: '#C9D3BC', c: '#EFD9A0', leaf: '#7C9170', shade: '#D9D2C2' },
  lilac: { bg: '#E7E1EE', a: '#B6A1CF', b: '#E3D7EF', c: '#F5E7B8', leaf: '#8D9F86', shade: '#8E79AA' },
  terra: { bg: '#F0DDD0', a: '#C9765B', b: '#EBB39A', c: '#F6E3C6', leaf: '#8B9A75', shade: '#A65A43' },
  white: { bg: '#EEEAE2', a: '#FBF9F4', b: '#E9E2D4', c: '#EFD49A', leaf: '#8A9C7E', shade: '#D8D0C0' },
}

export function Bloom({ palette = 'rose', variant = 0, className = '' }) {
  const p = PALETTES[palette] ?? PALETTES.rose
  const v = variant % 3

  return (
    <svg className={`bloom ${className}`} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
      <rect width="400" height="500" fill={p.bg} />
      <circle cx={v === 1 ? 90 : 320} cy={v === 2 ? 420 : 90} r="150" fill="#fff" opacity="0.28" />
      {/* 줄기 */}
      <g stroke={p.leaf} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M200 520 Q195 380 150 250" />
        <path d="M200 520 Q205 360 250 220" />
        <path d="M200 520 Q200 380 200 200" />
        <path d="M200 520 Q190 400 110 330" />
        <path d="M200 520 Q215 400 300 320" />
      </g>
      <Leaf x={170} y={380} len={90} rotate={-40} color={p.leaf} />
      <Leaf x={228} y={370} len={84} rotate={38} color={p.leaf} />
      <Leaf x={198} y={430} len={70} rotate={-8} color={p.leaf} />

      {v === 0 && (
        <>
          <Rose x={150} y={245} r={48} color={p.a} shade={p.shade} />
          <Petals x={252} y={212} r={52} count={8} color={p.b} center={p.c} rotate={12} />
          <Rose x={205} y={180} r={36} color={p.b} shade={p.a} />
          <Petals x={110} y={330} r={34} count={6} color={p.c} center={p.a} />
          <Tulip x={298} y={318} r={30} color={p.a} shade={p.shade} rotate={18} />
        </>
      )}
      {v === 1 && (
        <>
          <Tulip x={150} y={250} r={40} color={p.a} shade={p.shade} rotate={-14} />
          <Tulip x={252} y={220} r={42} color={p.b} shade={p.a} rotate={12} />
          <Tulip x={200} y={190} r={38} color={p.a} shade={p.shade} />
          <Petals x={112} y={332} r={30} count={5} color={p.c} center={p.a} />
          <Rose x={300} y={322} r={30} color={p.b} shade={p.a} />
        </>
      )}
      {v === 2 && (
        <>
          <Petals x={150} y={250} r={56} count={10} color={p.a} center={p.c} />
          <Petals x={255} y={215} r={46} count={9} color={p.b} center={p.shade} rotate={20} />
          <Rose x={205} y={175} r={34} color={p.c} shade={p.b} />
          <Petals x={108} y={335} r={30} count={7} color={p.b} center={p.c} />
          <Petals x={300} y={320} r={34} count={8} color={p.a} center={p.c} />
        </>
      )}
    </svg>
  )
}

export function PhotoOrBloom({ image, alt = '', palette, variant, className = '' }) {
  if (image) return <img className={`photo ${className}`} src={image} alt={alt} loading="lazy" />
  return <Bloom palette={palette} variant={variant} className={className} />
}
