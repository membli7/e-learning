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
