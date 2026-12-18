# 꽃날 · Flower Day

꽃집 '꽃날' 홈페이지 (React + Vite).

```bash
npm install
npm run dev     # 개발 서버
npm run build   # 배포용 빌드 (dist/)
```

- 가게 정보·상품·소식 내용은 `src/data.js` 한 곳에서 고칩니다. 주소·전화는 명함 기준이고, 영업시간·인스타그램은 아직 임시 값이에요.
- 가게 사진은 `public/photos/`에 있어요. 항목에 `image: "/photos/파일명.jpg"`를 넣으면 일러스트 대신 사진이 나와요.
- 사진이 없는 자리는 꽃 일러스트(`src/components/Bloom.jsx`)가 대신 보여요. 항목에 `image: '/photos/xxx.jpg'`를 넣으면 사진으로 바뀝니다.
- 페이지: `/` 홈, `/works` 소식(작품) 목록, `/works/:id` 작품 상세 + 같은 꽃 의뢰하기, `/story` 이야기(블로그), `/story/:slug` 글 + 댓글.
- 소식(works)은 나중에 "사진 + 키워드"를 올리면 AI가 글을 채워 같은 형태로 추가하게 만들 예정입니다.
- 댓글은 지금 방문자 브라우저(localStorage)에만 저장돼요. 다른 사람과 공유되려면 `src/lib/comments.js`를 서버(예: Supabase)로 바꿔야 합니다.
- 의뢰하기는 입력 내용으로 문자(sms)를 열거나, 복사해서 인스타그램 DM으로 보내는 방식이에요.
