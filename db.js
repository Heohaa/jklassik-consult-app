// 데이터베이스(SQLite) 연결 파일
// 데이터베이스 전체가 data/app.db 파일 하나다. (개발/운영 폴더에 각각 따로 생긴다)
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

// data 폴더가 없으면 만든다
const dataDir = path.join(__dirname, "data");
fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "app.db"));

// 상담 신청 표: 서버가 켜질 때 표가 없으면 만든다 (이미 있으면 그대로 둔다)
db.exec(`
  CREATE TABLE IF NOT EXISTS consult_requests (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    message    TEXT NOT NULL,
    created_at TEXT NOT NULL
  )
`);

module.exports = db;
