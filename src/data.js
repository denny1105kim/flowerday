// 가게 정보와 콘텐츠를 한곳에 모아 둔 파일입니다.
// 주소·전화·영업시간은 아직 임시 값이니 실제 정보로 바꿔 주세요.

export const shop = {
  name: '꽃 날',
  nameEn: 'Flower Day',
  tagline: '오늘을 꽃 피우는 날',
  intro:
    '계절의 꽃을 매일 아침 들여와, 받는 사람과 마음에 맞춰 한 다발씩 엮습니다. 특별한 날도, 그냥 그런 날도 꽃 날이 되도록.',
  phone: '010-0000-0000',
  instagram: '@flowerday',
  address: '서울시 ○○구 ○○로 00, 1층',
  hours: [
    { label: '화 – 토', value: '10:00 – 20:00' },
    { label: '일', value: '11:00 – 18:00' },
    { label: '월', value: '정기 휴무' },
  ],
}

export const collections = [
  { id: 'bouquet', title: '꽃다발', en: 'Bouquet', desc: '선물과 기념일을 위한 계절 꽃다발', price: '35,000원부터', palette: 'rose', variant: 0 },
  { id: 'basket', title: '꽃바구니', en: 'Basket', desc: '축하와 개업 선물로 좋은 바구니', price: '55,000원부터', palette: 'butter', variant: 2 },
  { id: 'plant', title: '화분 · 식물', en: 'Plants', desc: '오래 곁에 두는 초록 식물', price: '25,000원부터', palette: 'sage', variant: 1 },
  { id: 'subscription', title: '정기 꽃 구독', en: 'Subscription', desc: '2주마다 집으로 오는 제철 꽃', price: '월 59,000원', palette: 'lilac', variant: 2 },
]

// 소식(포스팅). 나중에 "사진 + 키워드"를 올리면 AI가 title·excerpt·body를 채워
// 이 형태 그대로 추가하게 만들 예정입니다.
export const posts = [
  {
    id: 1,
    date: '2026.12.16',
    tag: '이번 주 꽃',
    title: '겨울 한가운데, 하얀 라넌큘러스',
    excerpt: '겹겹이 쌓인 꽃잎이 천천히 열리는 라넌큘러스가 들어왔어요. 따뜻한 실내에서 일주일 넘게 피어 있어요.',
    keywords: ['라넌큘러스', '겨울', '화이트'],
    palette: 'white',
    variant: 2,
  },
  {
    id: 2,
    date: '2026.12.12',
    tag: '크리스마스',
    title: '연말 리스 클래스 모집',
    excerpt: '유칼립투스와 목화로 나만의 리스를 만들어요. 12월 주말 오후, 소규모로 진행합니다.',
    keywords: ['리스', '클래스', '연말'],
    palette: 'sage',
    variant: 0,
  },
  {
    id: 3,
    date: '2026.12.05',
    tag: '주문 제작',
    title: '프로포즈를 위한 붉은 장미 101송이',
    excerpt: '한 송이씩 고르고 다듬어 완성한 다발이에요. 떨리는 순간에 함께할 수 있어 기뻤습니다.',
    keywords: ['장미', '프로포즈', '주문 제작'],
    palette: 'terra',
    variant: 0,
  },
]
