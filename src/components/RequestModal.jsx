import { useEffect, useState } from 'react'
import { shop } from '../data.js'

// 작품을 보고 "같은 꽃으로 의뢰하기"를 누르면 뜨는 창.
// 아직 서버가 없어서, 입력한 내용으로 의뢰 메시지를 만들어
// 문자로 보내거나 복사해서 인스타그램 DM으로 보낼 수 있게 했습니다.
export default function RequestModal({ work, onClose }) {
  const [form, setForm] = useState({ name: '', date: '', pickup: '매장 픽업', memo: '' })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const message = [
    `[꽃날 의뢰] ${work.title}`,
    `이름: ${form.name || '-'}`,
    `받는 날짜: ${form.date || '-'}`,
    `받는 방법: ${form.pickup}`,
    form.memo && `요청 사항: ${form.memo}`,
    `작품 링크: ${window.location.origin}/works/${work.id}`,
  ]
    .filter(Boolean)
    .join('\n')

  const smsHref = `sms:${shop.phone.replaceAll('-', '')}?&body=${encodeURIComponent(message)}`

  async function copyForDm() {
    await navigator.clipboard.writeText(message)
    setCopied(true)
    if (shop.instagram) window.open(`https://ig.me/m/${shop.instagram}`, '_blank', 'noopener')
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="req-title" onClick={(e) => e.stopPropagation()}>
        <div className="modal-grip" aria-hidden="true" />
        <button className="modal-close" onClick={onClose} aria-label="닫기">
          ×
        </button>
        <p className="eyebrow">Order the same</p>
        <h2 id="req-title">같은 꽃으로 의뢰하기</h2>
        <p className="modal-work">
          {work.title} · <strong>{work.price}</strong>
        </p>

        <div className="form">
          <label>
            <span>이름</span>
            <input value={form.name} onChange={set('name')} placeholder="홍길동" />
          </label>
          <label>
            <span>받는 날짜</span>
            <input type="date" value={form.date} onChange={set('date')} />
          </label>
          <fieldset>
            <span>받는 방법</span>
            <div className="chips">
              {['매장 픽업', '퀵 배송', '택배 (식물·리스만)'].map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className={`chip ${form.pickup === opt ? 'is-on' : ''}`}
                  onClick={() => setForm({ ...form, pickup: opt })}
                >
                  {opt}
                </button>
              ))}
            </div>
          </fieldset>
          <label>
            <span>요청 사항</span>
            <textarea
              rows={3}
              value={form.memo}
              onChange={set('memo')}
              placeholder="색감, 크기, 예산, 메시지 카드 문구 등을 적어 주세요"
            />
          </label>
        </div>

        <p className="modal-hint">꽃은 그날 들어온 꽃으로 만들어 사진과 조금 다를 수 있어요. 확인 연락을 드린 뒤 의뢰가 확정돼요.</p>

        <div className="modal-actions">
          <a className="btn btn-dark" href={smsHref}>
            문자로 의뢰 보내기
          </a>
          <button className="btn btn-line" onClick={copyForDm}>
            {copied ? '복사됐어요' : shop.instagram ? '복사해서 인스타 DM' : '내용 복사하기'}
          </button>
        </div>
      </div>
    </div>
  )
}
