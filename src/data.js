// 가게 정보와 콘텐츠를 한곳에 모아 둔 파일입니다.
// 주소·전화·영업시간·가격은 아직 임시 값이니 실제 정보로 바꿔 주세요.

export const shop = {
  name: '꽃날',
  nameEn: 'Flower Day',
  owner: '배미옥',
  tagline: '오늘을 꽃 피우는 날',
  intro:
    '계절의 꽃을 매일 들여와, 받는 사람과 마음에 맞춰 한 다발씩 엮습니다. 특별한 날도, 그냥 그런 날도 꽃날이 되도록.',
  phone: '010-4136-6212',
  address: '전남 광양시 중마청룡길 8-5',
  addressShort: '광양 중마동',
  // 인스타그램과 영업시간은 아직 확인 전이에요. 실제 값으로 바꿔 주세요.
  instagram: '', // 예: 'flowerday_gy' (비워 두면 인스타 버튼이 숨겨져요)
  hours: [
    { label: '화 – 토', value: '10:00 – 20:00' },
    { label: '일', value: '11:00 – 18:00' },
    { label: '월', value: '정기 휴무' },
  ],
}

const q = encodeURIComponent(shop.address)
export const mapLinks = {
  naver: `https://map.naver.com/p/search/${q}`,
  kakao: `https://map.kakao.com/link/search/${q}`,
}

export const collections = [
  { id: 'bouquet', title: '꽃다발', en: 'Bouquet', desc: '선물과 기념일을 위한 계절 꽃다발', price: '35,000원부터', palette: 'rose', variant: 0 },
  { id: 'basket', title: '꽃바구니', en: 'Basket', desc: '축하와 개업 선물로 좋은 바구니', price: '55,000원부터', palette: 'butter', variant: 2, image: '/photos/basket-roses.jpg' },
  { id: 'plant', title: '화분 · 식물', en: 'Plants', desc: '오래 곁에 두는 초록 식물', price: '25,000원부터', palette: 'sage', variant: 1 },
  { id: 'subscription', title: '정기 꽃 구독', en: 'Subscription', desc: '2주마다 집으로 오는 제철 꽃', price: '월 59,000원', palette: 'lilac', variant: 2 },
]

// ─────────────────────────────────────────────
// 소식: 가게에서 만든 작품. "같은 꽃으로 의뢰하기"로 이어집니다.
// 나중에 사진 + 키워드 몇 개를 올리면 AI가 title·excerpt·body를 써서
// 이 형태 그대로 추가하게 됩니다.
// ─────────────────────────────────────────────
export const works = [
  {
    id: 'garden-rose-basket',
    date: '2026-12-17',
    category: '꽃바구니',
    title: '가든 장미와 리시안셔스 라탄 바구니',
    excerpt: '크림빛 가든 장미에 살구색 스프레이 장미, 붉은 거베라를 더해 풍성하게 담았어요.',
    body: [
      '손잡이가 있는 라탄 바구니에 크림빛 가든 장미와 하얀 리시안셔스를 넉넉히 꽂고, 살구색 스프레이 장미로 생기를 더했어요.',
      '붉은 거베라 두 송이로 포인트를 주고, 자유롭게 뻗은 그린 소재와 마트리카리아로 들판에서 막 꺾어 온 듯한 느낌을 살렸습니다. 생신, 집들이, 감사 선물로 좋아요.',
    ],
    flowers: ['가든 장미', '스프레이 장미', '리시안셔스', '거베라', '마트리카리아'],
    size: '대 (라탄 바구니)',
    price: '가격 문의',
    keywords: ['꽃바구니', '가든장미', '선물'],
    image: '/photos/basket-roses.jpg',
    palette: 'rose',
    variant: 0,
  },
  {
    id: 'chamomile-basket',
    date: '2026-12-15',
    category: '꽃바구니',
    title: '캐모마일 들꽃 바구니',
    excerpt: '작고 하얀 마트리카리아 사이로 빨간 열매와 노란 장미가 숨어 있는 들꽃 바구니예요.',
    body: [
      '데이지를 닮은 마트리카리아를 가득 채우고, 빨간 일렉스 열매와 오렌지·노랑 장미, 보랏빛 과꽃을 군데군데 넣었어요.',
      '정돈되지 않은 듯 자연스러운 선이 매력이라, 받는 분 책상이나 식탁에 두기 좋아요.',
    ],
    flowers: ['마트리카리아', '일렉스 열매', '장미', '과꽃'],
    size: '중 (라탄 바구니)',
    price: '가격 문의',
    keywords: ['들꽃', '캐모마일', '열매'],
    image: '/photos/chamomile-basket.jpg',
    palette: 'butter',
    variant: 2,
  },
  {
    id: 'white-ranunculus',
    date: '2026-12-16',
    category: '꽃다발',
    title: '겨울 한가운데, 하얀 라넌큘러스',
    excerpt: '겹겹이 쌓인 꽃잎이 천천히 열리는 라넌큘러스를 중심으로, 유칼립투스를 곁들여 차분하게 엮었어요.',
    body: [
      '추운 날에도 실내에 두면 일주일 넘게 천천히 피어나는 라넌큘러스예요. 처음엔 동그랗게 닫혀 있다가 하루하루 겹꽃잎을 펼치는 모습을 보는 재미가 있어요.',
      '하얀 라넌큘러스에 크림색 리시안셔스와 은빛 유칼립투스를 더해, 화려하기보다 단정한 다발로 완성했어요. 연말 감사 인사나 집들이 선물로 좋아요.',
    ],
    flowers: ['라넌큘러스', '리시안셔스', '유칼립투스'],
    size: '중 (지름 약 30cm)',
    price: '55,000원',
    keywords: ['라넌큘러스', '겨울', '화이트'],
    palette: 'white',
    variant: 2,
  },
  {
    id: 'christmas-wreath',
    date: '2026-12-12',
    category: '리스',
    title: '유칼립투스와 목화로 엮은 연말 리스',
    excerpt: '현관문에 걸어 두면 은은한 향이 퍼지는 리스. 말라도 그대로 예뻐서 한 계절 내내 즐길 수 있어요.',
    body: [
      '생 유칼립투스를 촘촘히 감고, 목화와 솔방울로 포인트를 줬어요. 시간이 지나면 자연스럽게 말라 드라이 리스가 됩니다.',
      '크기와 장식 색은 원하시는 대로 바꿔 드려요.',
    ],
    flowers: ['유칼립투스', '목화', '솔방울', '편백'],
    size: '지름 약 35cm',
    price: '68,000원',
    keywords: ['리스', '크리스마스', '드라이'],
    palette: 'sage',
    variant: 0,
  },
  {
    id: 'proposal-roses',
    date: '2026-12-05',
    category: '주문 제작',
    title: '프로포즈를 위한 붉은 장미 101송이',
    excerpt: '한 송이씩 고르고 다듬어 완성한 다발이에요. 떨리는 순간에 함께할 수 있어 기뻤습니다.',
    body: [
      '줄기가 곧고 꽃잎이 단단한 장미만 골라 101송이를 둥글게 엮었어요. 포장은 깊은 와인색 한지로 감쌌습니다.',
      '대형 다발은 꽃 수급 때문에 3일 전까지 예약해 주세요.',
    ],
    flowers: ['장미 (레드 나오미)'],
    size: '대형 (지름 약 70cm)',
    price: '350,000원',
    keywords: ['장미', '프로포즈', '대형 다발'],
    palette: 'terra',
    variant: 0,
  },
  {
    id: 'butter-basket',
    date: '2026-11-28',
    category: '꽃바구니',
    title: '개업 축하용 버터 옐로 바구니',
    excerpt: '노란 튤립과 미모사로 밝게 채운 바구니. 새로 문을 여는 가게에 환한 기운을 전해요.',
    body: [
      '노란 튤립, 미모사, 소국을 섞어 봄볕 같은 색감으로 만들었어요. 리본에 축하 문구를 넣어 드립니다.',
    ],
    flowers: ['튤립', '미모사', '소국'],
    size: '중 (높이 약 45cm)',
    price: '85,000원',
    keywords: ['개업', '튤립', '옐로'],
    palette: 'butter',
    variant: 1,
  },
  {
    id: 'lilac-mini',
    date: '2026-11-20',
    category: '꽃다발',
    title: '보랏빛 스토크 미니 다발',
    excerpt: '한 손에 쏙 들어오는 작은 다발. 부담 없이 건네기 좋은 크기예요.',
    body: ['향이 좋은 스토크를 중심으로 라벤더 빛 소재를 더했어요. 생일이나 졸업 선물로 인기가 많아요.'],
    flowers: ['스토크', '왁스플라워', '라벤더'],
    size: '소 (지름 약 20cm)',
    price: '35,000원',
    keywords: ['미니 다발', '보라', '생일'],
    palette: 'lilac',
    variant: 2,
  },
  {
    id: 'peach-wedding',
    date: '2026-11-14',
    category: '웨딩',
    title: '피치빛 부케와 부토니에',
    excerpt: '신부님 드레스 결에 맞춰 부드러운 피치 톤으로 엮은 웨딩 부케예요.',
    body: ['피치 장미와 스프레이 장미, 라넌큘러스를 둥글게 모아 리본으로 마감했어요. 부토니에도 같은 꽃으로 맞췄습니다.'],
    flowers: ['장미', '스프레이 장미', '라넌큘러스'],
    size: '부케 지름 약 25cm',
    price: '상담 후 결정',
    keywords: ['웨딩', '부케', '피치'],
    palette: 'rose',
    variant: 0,
  },
]

// ─────────────────────────────────────────────
// 이야기: 블로그 글. body는 문단 블록 목록입니다.
// { type: 'p' | 'h' | 'quote' | 'image', text, caption }
// ─────────────────────────────────────────────
export const stories = [
  {
    slug: 'first-winter',
    date: '2026-12-14',
    category: '꽃집 일기',
    title: '꽃날의 첫 겨울',
    subtitle: '새벽 꽃 시장에서 시작하는 하루',
    readMinutes: 4,
    palette: 'white',
    variant: 2,
    body: [
      { type: 'p', text: '겨울 새벽의 꽃 시장은 생각보다 훨씬 분주해요. 해가 뜨기도 전에 트럭이 들어오고, 상자마다 막 도착한 꽃들이 숨을 고르고 있죠.' },
      { type: 'p', text: '꽃날을 열고 처음 맞는 겨울이라, 어떤 꽃을 들여와야 손님들이 좋아하실지 매일 고민이 많았어요. 결국 정답은 늘 같았어요. 지금 가장 예쁜 꽃을 고르는 것.' },
      { type: 'h', text: '이번 겨울에 가장 예쁜 꽃' },
      { type: 'p', text: '라넌큘러스, 아네모네, 튤립. 겨울에서 봄으로 넘어가는 이 시기에만 만날 수 있는 꽃들이에요. 특히 라넌큘러스는 종이처럼 얇은 꽃잎이 수십 장 겹쳐 있어서, 피어나는 과정을 지켜보는 게 참 좋아요.' },
      { type: 'image', palette: 'rose', variant: 0, caption: '아침에 들어온 라넌큘러스' },
      { type: 'quote', text: '꽃은 사는 순간보다, 집에 데려가 매일 들여다보는 시간이 더 길어요.' },
      { type: 'p', text: '그래서 꽃을 고를 때 오늘 활짝 핀 꽃보다는, 며칠에 걸쳐 천천히 피어날 꽃을 권해 드리곤 해요. 그 며칠이 모두 꽃날이 되도록요.' },
    ],
  },
  {
    slug: 'keep-flowers-longer',
    date: '2026-12-08',
    category: '꽃 관리',
    title: '꽃을 오래 보는 다섯 가지 방법',
    subtitle: '물 갈기부터 놓는 자리까지',
    readMinutes: 3,
    palette: 'sage',
    variant: 1,
    body: [
      { type: 'p', text: '꽃다발을 받고 나서 가장 많이 듣는 질문이 “어떻게 하면 오래 볼 수 있어요?”예요. 어렵지 않으니 하나씩 따라 해 보세요.' },
      { type: 'h', text: '1. 줄기는 사선으로' },
      { type: 'p', text: '잘 드는 가위로 줄기 끝을 1–2cm 사선으로 잘라 주세요. 물이 닿는 면적이 넓어져 물을 더 잘 마셔요.' },
      { type: 'h', text: '2. 물은 매일, 화병은 깨끗하게' },
      { type: 'p', text: '물은 하루에 한 번 갈아 주시고, 물에 잠기는 잎은 떼어 주세요. 잎이 물속에서 상하면 꽃도 빨리 시들어요.' },
      { type: 'h', text: '3. 서늘한 곳에' },
      { type: 'p', text: '직사광선, 난방기 바람, 과일 옆은 피해 주세요. 과일에서 나오는 에틸렌이 꽃을 빨리 지게 해요.' },
      { type: 'quote', text: '밤에는 베란다처럼 서늘한 곳에 두면 하루 이틀은 더 볼 수 있어요.' },
    ],
  },
  {
    slug: 'why-flower-day',
    date: '2026-11-30',
    category: '꽃집 일기',
    title: '가게 이름을 ‘꽃날’로 지은 이유',
    subtitle: '꽃이 피는 날, 꽃을 건네는 날',
    readMinutes: 2,
    palette: 'terra',
    variant: 2,
    body: [
      { type: 'p', text: '가게 이름을 정하는 데 꽤 오래 걸렸어요. 예쁜 이름은 많았지만, 이 가게가 어떤 곳이었으면 좋겠는지를 담은 이름을 찾고 싶었거든요.' },
      { type: 'p', text: '‘꽃날’은 꽃이 피는 날이기도 하고, 꽃을 건네는 날이기도 해요. 기념일이 아니어도, 그냥 그런 하루여도, 꽃 한 송이가 있으면 그날은 꽃날이 된다고 생각했어요.' },
      { type: 'quote', text: '오늘을 꽃 피우는 날.' },
      { type: 'p', text: '앞으로 이 공간에 꽃 이야기, 가게 이야기, 그리고 손님들과 나눈 이야기를 천천히 적어 보려고 해요. 편하게 댓글 남겨 주세요.' },
    ],
  },
]

export function formatDate(iso) {
  return iso.replaceAll('-', '.')
}
