// 이야기(블로그) 댓글 저장소.
// 지금은 서버가 없어서 방문자 브라우저(localStorage)에만 저장됩니다.
// 즉, 내가 단 댓글은 나에게만 보여요. 실제 운영 전에 이 파일의 함수 세 개만
// 서버(예: Supabase, Firebase) 호출로 바꾸면 화면 코드는 그대로 쓸 수 있습니다.

const KEY = 'flowerday:comments'

const SEED = {
  'why-flower-day': [
    { id: 's1', name: '수연', text: '이름 너무 예뻐요. 지나가다 간판 보고 들어갔었는데 이런 뜻이었군요 🌷', createdAt: '2026-12-01T10:20:00+09:00' },
    { id: 's2', name: '민호', text: '어머니 생신 꽃다발 여기서 했는데 정말 좋아하셨어요. 다음에도 부탁드릴게요!', createdAt: '2026-12-03T19:05:00+09:00' },
  ],
  'keep-flowers-longer': [
    { id: 's3', name: '하은', text: '과일 옆에 두면 안 되는 건 처음 알았어요. 바로 옮겼습니다 ㅎㅎ', createdAt: '2026-12-09T08:40:00+09:00' },
  ],
}

function readAll() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : structuredClone(SEED)
  } catch {
    return structuredClone(SEED)
  }
}

function writeAll(all) {
  localStorage.setItem(KEY, JSON.stringify(all))
}

export async function getComments(slug) {
  return readAll()[slug] ?? []
}

export async function addComment(slug, { name, text }) {
  const all = readAll()
  const comment = {
    id: crypto.randomUUID(),
    name: name.trim().slice(0, 20),
    text: text.trim().slice(0, 1000),
    createdAt: new Date().toISOString(),
    mine: true,
  }
  all[slug] = [...(all[slug] ?? []), comment]
  writeAll(all)
  return comment
}

export async function deleteComment(slug, id) {
  const all = readAll()
  all[slug] = (all[slug] ?? []).filter((c) => !(c.id === id && c.mine))
  writeAll(all)
}

export function countComments(slug) {
  return (readAll()[slug] ?? []).length
}
