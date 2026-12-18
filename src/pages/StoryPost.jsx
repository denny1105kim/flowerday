import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Bloom, PhotoOrBloom } from '../components/Bloom.jsx'
import Comments from '../components/Comments.jsx'
import { shop, stories, formatDate } from '../data.js'
import NotFound from './NotFound.jsx'

function Block({ block }) {
  switch (block.type) {
    case 'h':
      return <h2>{block.text}</h2>
    case 'quote':
      return <blockquote>{block.text}</blockquote>
    case 'image':
      return (
        <figure>
          <div className="figure-media">
            <PhotoOrBloom image={block.image} alt={block.caption} palette={block.palette} variant={block.variant} />
          </div>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    default:
      return <p>{block.text}</p>
  }
}

export default function StoryPost() {
  const { slug } = useParams()
  const index = stories.findIndex((s) => s.slug === slug)
  const story = stories[index]
  const bar = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      bar.current?.style.setProperty('--p', p.toFixed(3))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [slug])

  if (!story) return <NotFound />

  const newer = stories[index - 1]
  const older = stories[index + 1]

  return (
    <article className="page-top article">
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className="article-head container-narrow">
        <Link to="/story" className="back">
          ← 이야기 목록
        </Link>
        <p className="story-card-cat">{story.category}</p>
        <h1>{story.title}</h1>
        <p className="article-sub">{story.subtitle}</p>
        <p className="story-card-meta">
          {formatDate(story.date)} · {story.readMinutes}분 읽기
        </p>
      </header>

      <div className="article-cover container">
        <PhotoOrBloom image={story.image} alt={story.title} palette={story.palette} variant={story.variant} />
      </div>

      <div className="article-body container-narrow">
        {story.body.map((b, i) => (
          <Block key={i} block={b} />
        ))}

        <div className="author">
          <div className="author-avatar">
            <Bloom palette="rose" variant={2} />
          </div>
          <div>
            <strong>{shop.name} 플로리스트</strong>
            <p>매일 아침 꽃 시장에서 하루를 시작해요. 꽃 이야기는 언제든 반가워요.</p>
          </div>
        </div>

        <nav className="article-nav">
          {older ? (
            <Link to={`/story/${older.slug}`}>
              <span>이전 글</span>
              {older.title}
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link to={`/story/${newer.slug}`} className="next">
              <span>다음 글</span>
              {newer.title}
            </Link>
          )}
        </nav>

        <Comments slug={story.slug} />
      </div>
    </article>
  )
}
