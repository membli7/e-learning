import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  courses,
  names,
  shuffle,
  questions,
  normalize,
} from "./public/course.js";

const host = process.env.HOST || "127.0.0.1",
  demo = host === "127.0.0.1" && process.env.DEMO !== "0";
const db = new DatabaseSync(
  process.env.DB_PATH || (demo ? "preview.db" : "school.db"),
);
const run = (s, ...a) => db.prepare(s).run(...a);
const all = (s, ...a) => db.prepare(s).all(...a);
const one = (s, ...a) => db.prepare(s).get(...a);
const id = () => randomBytes(24).toString("hex");
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT UNIQUE COLLATE NOCASE,role TEXT,salt TEXT,hash TEXT,seen INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid INTEGER,expires INTEGER);
CREATE TABLE IF NOT EXISTS progress(uid INTEGER,subject TEXT,topic INTEGER,done INTEGER,time INTEGER,due INTEGER,level INTEGER,PRIMARY KEY(uid,subject,topic));
CREATE TABLE IF NOT EXISTS days(uid INTEGER,day TEXT,PRIMARY KEY(uid,day));
CREATE TABLE IF NOT EXISTS notebooks(uid INTEGER,experiment TEXT,revision INTEGER,data TEXT,PRIMARY KEY(uid,experiment));
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY,uid INTEGER,kind TEXT,subject TEXT,title TEXT,start INTEGER,link TEXT,target INTEGER,quiz TEXT);
CREATE TABLE IF NOT EXISTS scores(uid INTEGER,event INTEGER,points INTEGER,time INTEGER,PRIMARY KEY(uid,event));
CREATE TABLE IF NOT EXISTS attempts(token TEXT PRIMARY KEY,uid INTEGER,subject TEXT,topic INTEGER,event INTEGER,quiz TEXT,expires INTEGER);
`);
const day = (t) => new Date(t + 10800000).toISOString().slice(0, 10);
const DAY = 86400000;
if (demo && !one("SELECT id FROM users")) {
  for (const n of ["Alex Morgan", "Ms. Rivera", "Sam Taylor"])
    run(
      "INSERT INTO users(name,role) VALUES (?,?)",
      n,
      n === "Ms. Rivera" ? "teacher" : "student",
    );
  for (const [subject, count] of [
    ["Physics", 3],
    ["Pure Mathematics", 2],
    ["Spanish", 1],
    ["Chemistry", 2],
    ["Biology", 1],
    ["French", 2],
  ])
    for (let i = 0; i < count; i++)
      run(
        "INSERT INTO progress VALUES(1,?,?,1,?,?,1)",
        subject,
        i,
        Date.now(),
        Date.now() + DAY,
      );
  for (let i = 0; i < 5; i++)
    run("INSERT INTO days VALUES(1,?)", day(Date.now() - DAY * i));
  run("INSERT INTO progress VALUES(1,?,2,0,?,0,0)", "French", Date.now() + 1);
}
function check(ok, msg = "Invalid request") {
  if (!ok) throw Error(msg, { cause: "client" });
}
function clean(x, min = 1, max = 60) {
  check(
    typeof x === "string" && x.trim().length >= min && x.length <= max,
    "Check the length of your entry.",
  );
  return x.trim();
}
function api(p, b, req, res) {
  const token = req.headers.cookie?.match(/(?:^|; )sid=([a-f0-9]+)/)?.[1] || "";
  const now = Date.now();
  let u = one(
    "SELECT id,name,role,seen FROM users JOIN sessions ON uid=id WHERE token=? AND expires>?",
    token,
    now,
  );
  function session(uid) {
    run("DELETE FROM sessions WHERE token=? OR expires<?", token, now);
    const key = id();
    run("INSERT INTO sessions VALUES(?,?,?)", key, uid, now + DAY * 7);
    res.setHeader(
      "Set-Cookie",
      "sid=" +
        key +
        "; HttpOnly; SameSite=Strict; Path=/; Max-Age=604800" +
        (process.env.SECURE_COOKIE === "1" ? "; Secure" : ""),
    );
    return {};
  }
  if (p === "logout") {
    run("DELETE FROM sessions WHERE token=?", token);
    return {};
  }
  if (p === "demo") {
    check(demo && [1, 2, 3].includes(b.uid));
    return session(b.uid);
  }
  if (p === "login" || p === "register") {
    const name = clean(b.name, 2, 32),
      password = clean(b.password, 8, 128);
    const found = one("SELECT * FROM users WHERE name=?", name);
    if (p === "login") {
      check(
        found?.hash &&
          timingSafeEqual(
            scryptSync(password, found.salt, 64),
            Buffer.from(found.hash, "hex"),
          ),
        "Incorrect name or password.",
      );
      return session(found.id);
    }
    check(!found, "That name is taken.");
    const salt = id(),
      role = b.teacher ? "teacher" : "student";
    if (!b.teacher && !demo)
      check(
        process.env.STUDENT_CODE && b.studentCode === process.env.STUDENT_CODE,
        "Ask the school administrator for the student code.",
      );
    if (b.teacher)
      check(
        process.env.TEACHER_CODE && b.code === process.env.TEACHER_CODE,
        "Ask the school administrator for the teacher code.",
      );
    return session(
      run(
        "INSERT INTO users(name,role,salt,hash) VALUES (?,?,?,?)",
        name,
        role,
        salt,
        scryptSync(password, salt, 64).toString("hex"),
      ).lastInsertRowid,
    );
  }
  if (!u && p === "state") return { demo };
  check(u, "Please sign in again.");
  const uid = u.id;
  if (p === "notebook") {
    check(typeof b.id === "string" && /^[a-z0-9-]{1,48}$/.test(b.id));
    const saved = one(
      "SELECT revision,data FROM notebooks WHERE uid=? AND experiment=?",
      uid,
      b.id,
    );
    const revision = saved?.revision ?? 0;
    if (!b.data)
      return { revision, data: saved ? JSON.parse(saved.data) : null };
    check(
      b.revision === revision,
      "Another tab updated this notebook. Export your work, then reopen the experiment.",
    );
    const { hypothesis, controls, conclusion, rows } = b.data;
    check(
      [hypothesis, controls, conclusion].every(
        (s) => typeof s === "string" && s.length <= 2000,
      ),
    );
    check(
      Array.isArray(rows) &&
        rows.length <= 100 &&
        rows.every(
          (r) =>
            [r.x, r.y].every(
              (v) => Number.isFinite(v) && Math.abs(v) <= 1e15,
            ) &&
            (r.raw === undefined ||
              (r.mode === "Measured" &&
                Array.isArray(r.raw) &&
                r.raw.length === 2 &&
                r.raw.every(Number.isFinite))) &&
            typeof r.note === "string" &&
            r.note.length <= 240 &&
            (r.series === undefined ||
              (typeof r.series === "string" && r.series.length <= 50)) &&
            ["Measured", "Simulation", "Computation"].includes(r.mode),
        ),
    );
    run(
      "INSERT OR REPLACE INTO notebooks VALUES(?,?,?,?)",
      uid,
      b.id,
      revision + 1,
      JSON.stringify({ hypothesis, controls, conclusion, rows }),
    );
    return { revision: revision + 1 };
  }
  const progress = () =>
    all("SELECT * FROM progress WHERE uid=? ORDER BY time DESC", uid);
  if (p === "state") {
    let streak = 0,
      days = new Set(
        all("SELECT day FROM days WHERE uid=?", uid).map((d) => d.day),
      );
    for (
      let t = days.has(day(now)) ? now : now - DAY;
      days.has(day(t));
      t -= DAY
    )
      streak++;
    const events = all(
      `SELECT e.id,e.title,e.uid,e.start,e.kind,e.link,e.subject,u.name,s.points FROM events e JOIN users u ON u.id=e.uid LEFT JOIN scores s ON s.event=e.id AND s.uid=? WHERE e.target=0 OR e.target=? OR e.uid=? ORDER BY e.id DESC`,
      uid,
      uid,
      uid,
    );
    return {
      demo,
      u,
      progress: progress(),
      streak,
      events,
      students:
        u.role === "teacher"
          ? all("SELECT name,id FROM users WHERE role='student'")
          : [],
      ranks: all(
        `SELECT name,subject,sum(points) points FROM (SELECT u.name,p.subject,50 points FROM progress p JOIN users u ON p.uid=u.id WHERE done=1 UNION ALL SELECT u.name,e.subject,s.points FROM scores s JOIN users u ON u.id=s.uid JOIN events e ON s.event=e.id) GROUP BY subject,name ORDER BY points DESC,name`,
      ),
    };
  }
  if (p === "seen") {
    run("UPDATE users SET seen=max(seen,?) WHERE id=?", Number(b.last), uid);
    return {};
  }
  const subject = b.subject;
  check(names.includes(subject));
  const c = courses[subject];
  if (p === "create") {
    const title = clean(b.title, 2);
    if (b.kind === "class") {
      check(u.role === "teacher", "Teachers only.");
      const url = new URL(clean(b.link, 10, 1500), "https://invalid.local");
      check(
        url.protocol === "https:" &&
          /(^|\.)zoom\.(us|com)$/.test(url.hostname) &&
          /^\/(j|my|wc)\//.test(url.pathname) &&
          !url.username &&
          !url.password &&
          !url.searchParams.has("zak"),
        "Use a Zoom meeting join link.",
      );
      check(
        Number.isSafeInteger(b.start) &&
          b.start >= now - 3600000 &&
          b.start < now + DAY * 730,
        "Choose an upcoming lesson time.",
      );
      check(
        b.target === 0 ||
          one("SELECT id FROM users WHERE role='student' AND id=?", b.target),
      );
      run(
        "INSERT INTO events(uid,kind,subject,title,start,link,target) VALUES(?,?,?,?,?,?,?)",
        uid,
        "class",
        subject,
        title,
        b.start,
        url.href,
        b.target,
      );
    } else {
      check(b.kind === "contest");
      const quiz = shuffle(
        c.topics.flatMap((t, i) =>
          questions(subject, i).map((q) => ({
            ...q,
            context: t.title,
            notes: t.cards ? "" : t.notes,
          })),
        ),
      ).slice(0, 6);
      run(
        "INSERT INTO events(uid,kind,subject,title,start,target,quiz) VALUES(?,?,?,?,?,0,?)",
        uid,
        "contest",
        subject,
        title,
        now,
        JSON.stringify(quiz),
      );
    }
    return {};
  }
  const contest = () =>
    one(
      "SELECT * FROM events WHERE id=? AND kind='contest' AND subject=?",
      b.event,
      subject,
    );
  if (p === "board") {
    check(contest());
    return all(
      "SELECT name,points FROM scores JOIN users ON uid=id WHERE event=? ORDER BY points DESC,time",
      b.event,
    );
  }
  if (p === "begin") {
    let quiz,
      topic = -1;
    if (b.event) {
      const e = contest();
      check(
        e &&
          now < e.start + DAY &&
          !one("SELECT uid FROM scores WHERE uid=? AND event=?", uid, e.id),
        "Competition closed or already played.",
      );
      quiz = JSON.parse(e.quiz);
    } else {
      topic = b.topic;
      check(Number.isInteger(topic) && c.topics[topic]);
      quiz = questions(subject, topic);
      run(
        "INSERT INTO progress VALUES(?,?,?,0,?,0,0) ON CONFLICT(uid,subject,topic) DO UPDATE SET time=excluded.time",
        uid,
        subject,
        topic,
        now,
      );
    }
    const key = id();
    run("DELETE FROM attempts WHERE expires<?", now);
    run(
      "INSERT INTO attempts VALUES(?,?,?,?,?,?,?)",
      key,
      uid,
      subject,
      topic,
      b.event || 0,
      JSON.stringify(quiz),
      now + 3600000,
    );
    return { key, quiz: quiz.map(({ ans, ...rest }) => rest) };
  }
  if (p === "finish") {
    const a = one(
      "SELECT * FROM attempts WHERE uid=? AND token=? AND subject=? AND expires>?",
      uid,
      b.key,
      subject,
      now,
    );
    check(a, "Session expired. Please restart.");
    const quiz = JSON.parse(a.quiz);
    check(Array.isArray(b.answers) && b.answers.length === quiz.length);
    const correct = quiz.map(({ ans, numeric }, i) => {
      const val = clean(b.answers[i], 1, 250);
      return numeric
        ? Math.abs(Number(val) - Number(ans)) <= 0.00501
        : normalize(val) === normalize(ans);
    });
    const count = correct.filter(Boolean).length,
      passed = count === quiz.length;
    let points = 0;
    if (a.event) {
      const e = one("SELECT start FROM events WHERE id=?", a.event);
      check(
        now < e.start + DAY &&
          !one("SELECT uid FROM scores WHERE uid=? AND event=?", uid, a.event),
        "Competition closed or already played.",
      );
      points = count * 10;
      run("INSERT INTO scores VALUES(?,?,?,?)", uid, a.event, points, now);
    } else {
      const old = one(
        "SELECT * FROM progress WHERE uid=? AND subject=? AND topic=?",
        uid,
        subject,
        a.topic,
      );
      points = passed && !old.done ? 50 : 0;
      const level = passed
        ? Math.min(5, old.level + Number(now >= old.due))
        : 0;
      run(
        "UPDATE progress SET done=?,time=?,due=?,level=? WHERE uid=? AND subject=? AND topic=?",
        Number(passed || old.done),
        now,
        passed ? now + DAY * 2 ** (level - 1) : now,
        level,
        uid,
        subject,
        a.topic,
      );
    }
    run("DELETE FROM attempts WHERE token=?", a.token);
    run("INSERT OR IGNORE INTO days VALUES(?,?)", uid, day(now));
    return {
      correct,
      count,
      points,
      solutions: a.event ? [] : quiz.map((q) => q.ans),
    };
  }
  check(false);
}
const assets = {
  "/": "public/index.html",
  "/icons.js": "node_modules/lucide/dist/umd/lucide.min.js",
  "/font.woff2":
    "node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
};
for (const f of [
  "app.js",
  "art.js",
  "course.js",
  "style.css",
  "lab.js",
  "experiments.js",
  "lab.css",
])
  assets["/" + f] = "public/" + f;
for (const { flag } of Object.values(courses))
  if (flag)
    assets["/" + flag + ".svg"] =
      "node_modules/flag-icons/flags/1x1/" + flag + ".svg";
const cache = new Map();
http
  .createServer(async (req, res) => {
    try {
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Referrer-Policy", "no-referrer");
      if (req.url.startsWith("/api/")) {
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        check(
          req.method === "POST" &&
            req.headers["content-type"] === "application/json" &&
            (!demo ||
              /^localhost:\d+$|^127\.0\.0\.1:\d+$/.test(req.headers.host)),
        );
        let data = "";
        req.setEncoding("utf8");
        for await (const chunk of req) {
          data += chunk;
          check(data.length < (req.url === "/api/notebook" ? 200000 : 20000));
        }
        return res.end(
          JSON.stringify(api(req.url.slice(5), JSON.parse(data), req, res)),
        );
      }
      const file = assets[req.url];
      if (!file) {
        res.writeHead(404);
        return res.end();
      }
      if (!cache.has(file) || demo) cache.set(file, readFileSync(file));
      res.setHeader(
        "Content-Type",
        {
          html: "text/html",
          css: "text/css",
          js: "text/javascript",
          woff2: "font/woff2",
          svg: "image/svg+xml",
        }[file.split(".").pop()],
      );
      res.end(cache.get(file));
    } catch (err) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          error:
            err.cause === "client"
              ? err.message
              : "Check your details and try again.",
        }),
      );
    }
  })
  .on("error", (err) => {
    if (err.code !== "EADDRINUSE") throw err;
    console.error(
      `Port ${err.port} is already in use on ${host}. This copy of Lumio did not start.`,
    );
    if (demo) {
      console.error(
        `If Lumio is already running, open http://${host}:${err.port}/ or stop it with Ctrl+C in its original terminal before restarting.`,
      );
    }
    process.exitCode = 1;
  })
  .listen(Number(process.env.PORT || 3000), host, () =>
    console.log("Lumio http://" + host + ":" + (process.env.PORT || 3000)),
  );
