import { useEffect, useState } from 'react'
import { addComment, deleteComment, getComments } from '../lib/comments.js'

const AVATAR_COLORS = ['#FBE1EB', '#E3EDDD', '#ECE3F7', '#F8D7E4', '#DCE8D6', '#E4D8F3']

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000
  if (diff < 60) return '방금 전'
  if (diff < 3600) return `${Math.floor(diff / 60)}분 전`
  if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}일 전`
  return new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })
}

function colorFor(name) {
  let h = 0
  for (const ch of name) h = (h + ch.charCodeAt(0)) % AVATAR_COLORS.length
  return AVATAR_COLORS[h]
}

export default function Comments({ slug }) {
  const [list, setList] = useState([])
  const [name, setName] = useState(() => localStorage.getItem('flowerday:name') ?? '')
  const [text, setText] = useState('')

  useEffect(() => {
    getComments(slug).then(setList)
  }, [slug])

  async function submit(e) {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    localStorage.setItem('flowerday:name', name.trim())
    const c = await addComment(slug, { name, text })
    setList((l) => [...l, c])
    setText('')
  }

  async function remove(id) {
    await deleteComment(slug, id)
    setList((l) => l.filter((c) => c.id !== id))
  }

  return (
    <section className="comments" aria-labelledby="comments-title">
      <h2 id="comments-title">
        댓글 <span>{list.length}</span>
      </h2>

      {list.length === 0 && <p className="comments-empty">첫 댓글을 남겨 주세요 🌸</p>}

      <ul className="comment-list">
        {list.map((c) => (
          <li key={c.id} className="comment">
            <div className="comment-avatar" style={{ background: colorFor(c.name) }}>
              {c.name.slice(0, 1)}
            </div>
            <div className="comment-main">
              <p className="comment-head">
                <strong>{c.name}</strong>
                <time dateTime={c.createdAt}>{timeAgo(c.createdAt)}</time>
                {c.mine && (
                  <button className="comment-del" onClick={() => remove(c.id)}>
                    삭제
                  </button>
                )}
              </p>
              <p className="comment-text">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <form className="comment-form" onSubmit={submit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" maxLength={20} aria-label="이름" />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="따뜻한 한마디를 남겨 주세요"
          rows={3}
          maxLength={1000}
          aria-label="댓글 내용"
        />
        <div className="comment-form-foot">
          <span>{text.length} / 1000</span>
          <button className="btn btn-dark btn-sm" disabled={!name.trim() || !text.trim()}>
            댓글 남기기
          </button>
        </div>
      </form>
    </section>
  )
}
