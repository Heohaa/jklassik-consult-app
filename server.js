// 상담 신청 앱의 서버 프로그램 (Node.js + express)
const express = require("express");
const path = require("path");
require("./db"); // 데이터베이스를 열고, 상담 신청 표가 없으면 만든다

const app = express();
// 포트(문 번호): 환경변수 PORT가 있으면 그 값, 없으면 3000번
const PORT = process.env.PORT || 3000;

// public 폴더 안의 파일(index.html 등)을 손님에게 그대로 보여 준다
app.use(express.static(path.join(__dirname, "public")));

// /hello 로 들어오면 서버가 "그때그때 만든 답"을 보낸다
app.get("/hello", (req, res) => {
  const now = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });
  res.send("서버가 방금 만든 답입니다. 지금 시각: " + now);
});

app.listen(PORT, () => {
  console.log("서버가 " + PORT + "번 문에서 기다리는 중입니다.");
});
