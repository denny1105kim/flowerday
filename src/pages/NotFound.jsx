import { Link } from 'react-router-dom'
import { Bloom } from '../components/Bloom.jsx'

export default function NotFound() {
  return (
    <section className="section page-top container not-found">
      <div className="not-found-art">
        <Bloom palette="lilac" variant={1} />
      </div>
      <h1>찾으시는 페이지가 없어요</h1>
      <p>주소가 바뀌었거나 글이 내려갔을 수 있어요.</p>
      <Link className="btn btn-dark" to="/">
        처음으로
      </Link>
    </section>
  )
}
