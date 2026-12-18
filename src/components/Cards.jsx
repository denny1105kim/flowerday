import { Link } from 'react-router-dom'
import { PhotoOrBloom } from './Bloom.jsx'
import { formatDate } from '../data.js'

export function SectionHead({ en, title, desc, action }) {
  return (
    <div className="section-head reveal">
      <div>
        <p className="eyebrow">{en}</p>
        <h2>{title}</h2>
        {desc && <p className="section-desc">{desc}</p>}
      </div>
      {action}
    </div>
  )
}

export function WorkCard({ work }) {
  return (
    <Link to={`/works/${work.id}`} className="work-card reveal">
      <div className="work-media">
        <PhotoOrBloom image={work.image} alt={work.title} palette={work.palette} variant={work.variant} />
        <span className="work-cta">같은 꽃 의뢰하기</span>
      </div>
      <div className="work-body">
        <p className="post-meta">
          <span className="tag">{work.category}</span>
          {formatDate(work.date)}
        </p>
        <h3>{work.title}</h3>
        <p className="work-price">{work.price}</p>
      </div>
    </Link>
  )
}

export function StoryCard({ story, commentCount, large = false }) {
  return (
    <Link to={`/story/${story.slug}`} className={`story-card reveal ${large ? 'is-large' : ''}`}>
      <div className="story-card-media">
        <PhotoOrBloom image={story.image} alt={story.title} palette={story.palette} variant={story.variant} />
      </div>
      <div className="story-card-body">
        <p className="story-card-cat">{story.category}</p>
        <h3>{story.title}</h3>
        <p className="story-card-sub">{story.subtitle}</p>
        <p className="story-card-meta">
          {formatDate(story.date)} · {story.readMinutes}분 읽기
          {commentCount != null && <> · 댓글 {commentCount}</>}
        </p>
        {large && <span className="read-more">읽어 보기</span>}
      </div>
    </Link>
  )
}
