import {
  experiments,
  designs,
  university,
  reductions,
} from "./public/experiments.js";
import { statistics, fit } from "./public/lab.js";
import assert from "node:assert/strict";
import { courses, names, questions, round } from "./public/course.js";
process.env.DB_PATH = ":memory:";
process.env.PORT = "34581";
process.env.DEMO = "0";
process.env.HOST = "127.0.0.1";
process.env.STUDENT_CODE = "students";
process.env.TEACHER_CODE = "test-code";
await import("./server.mjs");
function client() {
  let cookie = "";
  return async (path, body = {}, expect = 200) => {
    const res = await fetch("http://127.0.0.1:34581/api/" + path, {
      method: "POST",
      headers: { "Content-Type": "application/json", cookie },
      body: JSON.stringify(body),
    });
    if (res.headers.has("set-cookie"))
      cookie = res.headers.get("set-cookie").split(";")[0];
    const data = await res.json();
    assert.equal(res.status, expect, JSON.stringify(data));
    return data;
  };
}
try {
  const student = client(),
    teacher = client(),
    peer = client();
  const password = "sample123";
  await student("demo", { uid: 1 }, 400);
  await teacher(
    "register",
    { name: "Instructor", password, teacher: true, code: "no" },
    400,
  );
  await teacher("register", {
    name: "Instructor",
    password,
    teacher: true,
    code: "test-code",
  });
  await student("register", { name: "Learner", password }, 400);
  await student("register", {
    name: "Learner",
    password,
    studentCode: "students",
  });
  await peer("register", { name: "Player", password, studentCode: "students" });
  const ids = new Set();
  for (const e of experiments) {
    assert(!ids.has(e.id) && /^[a-z0-9-]+$/.test(e.id), e.id);
    ids.add(e.id);
    assert(e.method && e.title && e.x && e.y, e.id);
    assert(
      e.refs.every(
        (ref, i) =>
          university[ref] ||
          (designs[ref] && Number(e.pages[i].split(":")[1]) > 0),
      ),
    );
    assert(e.run || e.example, e.id);
    if (e.example) {
      assert(e.example.question && e.example.rows.length >= 2, e.id);
      for (const { x, y } of e.example.rows)
        assert(Number.isFinite(x) && Number.isFinite(y), e.id);
    }
    if (e.run) {
      assert(e.initial >= e.min && e.initial <= e.max, e.id);
      for (const x of [e.min, e.initial, e.max]) {
        const y = e.run(x);
        assert(Number.isFinite(y) && Math.abs(y) <= 1e15, e.id);
      }
    }
  }
  for (const [id, r] of Object.entries(reductions)) {
    assert(ids.has(id), id);
    const readings = id === "buoyancy" ? [2, 1, 1] : [1, 2, 1];
    assert(r.valid(...readings), id);
    assert(Number.isFinite(r.calculate(...readings)), id);
  }
  assert(!reductions.osmosis.valid(0, 1));
  assert(!reductions.pendulum.valid(1, 0));
  assert(!reductions.titration.valid(2, 1));
  assert.equal(reductions.spring.calculate(12, 16), 4);
  assert.equal(reductions.mitosis.calculate(12, 60), 20);
  assert.equal(reductions.solubility.calculate(20, 50), 40);
  for (const key of Object.keys(designs))
    assert(experiments.some((e) => e.refs.includes(key)));
  assert.deepEqual(
    fit([
      { x: 1, y: 5 },
      { x: 2, y: 7 },
      { x: 3, y: 9 },
    ]),
    { slope: 2, intercept: 3, r2: 1 },
  );
  assert.equal(
    fit([
      { x: 1, y: 4 },
      { x: 1, y: 9 },
    ]),
    null,
  );
  const run = (id, x) => experiments.find((e) => e.id === id).run(x);
  assert.equal(run("binary", 64), 7);
  assert.equal(run("linear", 64), 64);
  assert.equal(run("merge", 8), 12);
  assert.equal(run("insertion", 8), 28);
  assert(Math.abs(run("trap", 10) - 1 / 600) < 1e-12);
  assert(run("newton", 10) < 1e-12);
  assert(run("jacobi", 20) < 1e-8);
  assert(run("bisection", 30) < 1e-8);
  assert(run("euler", 100) < run("euler", 10));
  assert(run("roundoff", 18) > run("roundoff", 6));
  assert(run("pi", 2000) <= 4 && run("pi", 2000) >= 0);
  assert(run("walk", 5) >= 1 && run("walk", 5) <= 5);
  assert.equal(run("spring", 2), 4);
  assert.equal(run("boyle", 30), 200);
  assert.equal(run("joint", 20), 5);
  const data = {
    hypothesis: "Test",
    controls: "Same apparatus",
    conclusion: "Discuss results",
    rows: [
      { x: 2, y: 3, mode: "Measured", note: "A" },
      { x: 2, y: 5, mode: "Measured", note: "B" },
    ],
  };
  assert.deepEqual(statistics(data.rows), [
    { x: 2, y: 4, n: 2, sd: Math.sqrt(2) },
  ]);
  assert.equal(
    (await student("notebook", { id: "spring", revision: 0, data })).revision,
    1,
  );
  await student("notebook", { id: "spring", revision: 0, data }, 400);
  await student(
    "notebook",
    { id: "spring", revision: 1, data: { ...data, rows: [{ x: null }] } },
    400,
  );
  assert.equal((await peer("notebook", { id: "spring" })).data, null);
  assert.deepEqual((await student("notebook", { id: "spring" })).data, data);
  console.log(
    experiments.length +
      " investigations checked, algorithm checks and private notebooks passed",
  );
  const target = (await student("state")).u.id;
  const subject = "French";
  const invite = {
    title: "Speaking",
    kind: "class",
    subject,
    target,
    link: "https://zoom.us/j/123456789",
    start: Date.now(),
  };
  await student("create", invite, 400);
  await teacher("create", { ...invite, link: "https://example.com/j/1" }, 400);
  await teacher("create", invite);
  const e = (await student("state")).events[0];
  assert.equal(e.link, invite.link);
  assert.equal((await peer("state")).events.length, 0);
  await student("seen", { last: e.id });
  assert.equal((await student("state")).u.seen, e.id);
  console.log("Registration, role gates, Zoom invites and read status passed");
  let total = 0;
  for (const subject of names) {
    const c = courses[subject];
    for (const [topic, t] of c.topics.entries()) {
      total++;
      if (t.lab)
        for (let x = t.lab.min; x <= t.lab.max; x++)
          assert(Number.isFinite(t.lab.calc(x)));
      const { key, quiz } = await student("begin", { subject, topic });
      assert(quiz.length >= 3);
      const answers = quiz.map((q) => {
        assert(!("ans" in q));
        if (t.cards)
          return t.cards.flatMap((c) => [c.word, c.en]).includes(q.audio)
            ? t.cards.find(
                (c) => c.word === q.audio && q.options.includes(c.en),
              ).en
            : t.cards.find((c) => q.q.includes("“" + c.en + "”")).word;
        if (t.lab)
          return q.options
            ? t.options[0]
            : round(t.lab.calc(Number(q.q.split(" = ")[1].split(" ")[0])));
        const x = [2, 3, 4, 5, 6, 7, 8, 9].find(
          (x) => t.prompt.replace("#", x) === q.q,
        );
        return round(t.calc(x));
      });
      const result = await student("finish", { subject, key, answers });
      assert.equal(result.points, 50, subject + " " + topic);
    }
  }
  console.log(total + " lessons passed with server scoring");
  assert.equal(
    (await student("state")).progress.filter((x) => x.done).length,
    total,
  );
  await peer("create", { kind: "contest", title: "Challenge", subject });
  const event = (await student("state")).events[0].id;
  for (const user of [peer, student]) {
    const { key, quiz } = await user("begin", { event, subject });
    assert.equal(quiz.length, 6);
    const answers = quiz.map((q) => {
      const cards = courses.French.topics.find(
        (t) => t.title === q.context,
      ).cards;
      return q.audio
        ? cards.find((c) => c.word === q.audio && q.options.includes(c.en)).en
        : cards.find((c) => q.q.includes("“" + c.en + "”")).word;
    });
    const data = await user("finish", { key, subject, answers });
    assert.equal(data.points, 60);
    await user("finish", { key, subject, answers }, 400);
    await user("begin", { event, subject }, 400);
  }
  assert.equal((await teacher("board", { event, subject })).length, 2);
  await student("logout");
  await student("login", { name: "Learner", password });
  const final = await student("state");
  assert.equal(
    final.ranks.find((r) => r.name === "Learner" && r.subject === "French")
      .points,
    460,
  );
  assert.equal(final.streak, 1);
  console.log(
    "Competition, duplicate prevention, persistence and rankings passed",
  );
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}
