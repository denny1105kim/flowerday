# 꽃 날 · Flower Day

꽃집 '꽃 날' 홈페이지 (React + Vite).

```bash
npm install
npm run dev     # 개발 서버
npm run build   # 배포용 빌드 (dist/)
```

- 가게 정보·상품·소식 내용은 `src/data.js` 한 곳에서 고칩니다. 주소·전화·영업시간은 아직 임시 값이에요.
- 사진이 없는 자리는 꽃 일러스트(`src/components/Bloom.jsx`)가 대신 보여요. 항목에 `image: '/photos/xxx.jpg'`를 넣으면 사진으로 바뀝니다.
- 소식(posts)은 나중에 "사진 + 키워드"를 올리면 AI가 글을 채워 같은 형태로 추가하게 만들 예정입니다.
