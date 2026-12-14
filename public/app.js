import { courses, names, round, shuffle } from "./course.js";
import { paris, art, anatomy } from "./art.js";
const $ = (s) => document.querySelector(s),
  site = $("#site"),
  modal = $("dialog");
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const icon = (n) => `<i data-lucide="${n}"></i>`;
const paint = () => lucide.createIcons();
const logo = `<div class="brand"><svg viewBox="0 0 44 44"><path fill="#ff692e" d="M2 9q11 0 18 7v24Q13 33 2 33ZM42 9Q31 9 24 16v24q7-7 18-7Z"/><circle cx="22" cy="6" r="5.5" fill="#ff9630"/></svg>Lumio</div>`;
const avatar = `<svg class="avatar" viewBox="0 0 50 50" aria-hidden="true"><rect width="50" height="50" fill="#ffcd89"/><path fill="#426aa7" d="M5 50q3-15 20-15t20 15"/><rect x="20" y="30" width="10" height="11" rx="4" fill="#ba6943"/><rect x="11" y="10" width="28" height="27" rx="13" fill="#dc8c58"/><path fill="#352738" d="M11 24Q2 15 10 10q0-6 8-5q4-7 11-1q8-3 9 4q8 2 1 16l-5-10q-8 6-19 2Z"/><path stroke="#362735" stroke-width="2.7" stroke-linecap="round" d="M19 23v1m12-1v1"/><path fill="white" d="M21 29h8q-4 6-8 0"/></svg>`;
const nav = [
  "Dashboard",
  "My subjects",
  "Hypothesis Lab",
  "Live classes",
  "Competitions",
  "Leaderboard",
];
const icons = [
  "layout-dashboard",
  "book-open",
  "flask-conical",
  "video",
  "trophy",
  "chart-no-axes-column",
];
const btn = (action, label, cls = "primary") =>
  `<button type="button" data-act="${action}" class="${cls}">${label}</button>`;
const bar = (n) => `<div class="bar"><div style="width:${n}%"></div></div>`;
const badge = (n) =>
  courses[n].flag
    ? `<img class="flag" alt="" src="/${courses[n].flag}.svg">`
    : `<span class="badge" style="color:${courses[n].color}">${icon(courses[n].icon)}</span>`;
const when = (n) =>
  new Date(n).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
const opt = (v, label = v) =>
  `<option value="${esc(v)}">${esc(label)}</option>`;
const select = (selected = "", list = names) =>
  `<select aria-label="Subject" name="subject">${list.map((n) => opt(n).replace("<option", n === selected ? "<option selected" : "<option")).join("")}</select>`;
let state,
  page = 0,
  group = "All",
  name = "French",
  idx = 0,
  attempt,
  answers = [],
  step = 0,
  result,
  contest = 0,
  board = [],
  timer,
  auth = false;
function toast(msg) {
  if (modal.open) {
    let error = modal.querySelector("[role=status]");
    if (!error) {
      error = document.createElement("p");
      error.role = "status";
      modal.prepend(error);
    }
    error.textContent = msg;
    return;
  }
  clearTimeout(timer);
  $("#toast").textContent = msg;
  $("#toast").classList.add("show");
  timer = setTimeout(() => $("#toast").classList.remove("show"), 4000);
}
async function api(path, body = {}) {
  const r = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await r.json();
  if (!r.ok) throw Error(data.error);
  return data;
}
const refresh = async () => (state = await api("state"));
const progress = (n) => state.progress.filter((p) => p.subject === n);
const done = (n) => progress(n).filter((p) => p.done).length;
const percent = (n) => Math.round((done(n) / courses[n].topics.length) * 100);
const xp = () =>
  state.ranks
    .filter((p) => p.name === state.u.name)
    .reduce((a, b) => a + b.points, 0);
function next(n) {
  const ps = progress(n),
    due = ps.filter((p) => p.due <= Date.now()).sort((a, b) => a.time - b.time);
  return (
    due.find((p) => !p.level)?.topic ??
    due[0]?.topic ??
    courses[n].topics.findIndex(
      (t, i) => !ps.some((p) => p.topic === i && p.done),
    )
  );
}
const alerts = () =>
  state.events.filter((e) => e.uid !== state.u.id && e.id > state.u.seen);
function popup(title, content) {
  modal.innerHTML = `<div class="row"><h2>${title}</h2>${btn("close", icon("x"), "circle")}</div>${content}`;
  if (!modal.open) modal.showModal();
  paint();
}
function account() {
  popup(
    "My account",
    `<p>${esc(state.u.name)} · ${state.u.role}</p>${state.demo ? profiles() : ""}${btn("logout", "Sign out", "outline")}`,
  );
}
function profiles() {
  return `<h3>Local preview profiles</h3><div class="stack">${["Alex Morgan · student", "Ms. Rivera · teacher", "Sam Taylor · student"].map((n, i) => btn("profile:" + (i + 1), n, "outline")).join("")}</div>`;
}
function login(register = false) {
  site.innerHTML = `<main class="login">${logo}<div class="panel"><h1>${register ? "Join your school" : "Welcome back"}</h1><form id="${register ? "register" : "login"}"><label>School username<input name="name" required minlength="2" maxlength="32" autocomplete="username"></label><label>Password<input type="password" name="password" minlength="8" required placeholder="At least eight characters"></label>${register ? `<label>Role<select name="role"><option value="student">Student</option><option value="teacher">Teacher</option></select></label><label>School registration code${state.demo ? " (optional for preview students)" : ""}<input type="password" name="code" autocomplete="off"></label>` : ""}<button class="primary">${register ? "Create account" : "Sign in"}</button></form>${btn(register ? "signIn" : "signUp", register ? "Already registered? Sign in" : "Create an account", "link")}${state.demo ? profiles() : ""}</div></main>`;
}
function hero() {
  const n = state.progress[0]?.subject || "French",
    c = courses[n],
    i = Math.max(0, next(n)),
    p = percent(n);
  return `<section class="hero ${n === "French" ? "" : "other"}" style="--accent:${c.color}">${n === "French" ? paris : art(n)}
 <div class="heroContent"><div class="eyebrow">${icon("book-open")} ${progress(n).length ? "Continue learning" : "Start learning"}</div>
 <h2>${badge(n)} ${n}</h2><div class="unit">Unit ${i + 1} <span>•</span> ${c.topics[i].title}</div>
 <div class="meter">${bar(p)}${p}%</div>
 ${btn("learn:" + names.indexOf(n) + ":" + i, (progress(n).length ? "Continue lesson" : "Start lesson") + icon("arrow-right"))}</div></section>`;
}
function cards() {
  return `<div class="row subhead"><h2>${page === 0 ? "My subjects" : page === 2 ? "More science lessons" : "All subjects"}</h2>${page === 0 ? btn("page:1", "View all " + icon("arrow-right"), "link") : ""}</div>
 ${page === 2 ? "" : `<div class="chips">${["All", "Languages", "Sciences", "Mathematics"].map((g) => btn("filter:" + g, g, g === group ? "chosen" : "")).join("")}</div>`}
 <section class="grid">${names
   .filter((n) => group === "All" || courses[n].group === group)
   .map((n) => {
     const c = courses[n],
       p = percent(n);
     return `<button class="course" style="--accent:${c.color}" data-act="course:${names.indexOf(n)}">${art(n)}${badge(n)}<strong>${n}</strong><small>${done(n)} of ${c.topics.length} ${c.icon && c.group === "Sciences" ? "practicals" : "lessons"}</small><div class="meter">${bar(p)}${p}%</div></button>`;
   })
   .join("")}</section>`;
}
function topics() {
  const c = courses[name];
  return `${btn("page:" + (c.group === "Sciences" ? 2 : 1), icon("chevron-left") + " Subjects", "link")}<h1>${badge(name)} ${name}</h1><p>${done(name)} of ${c.topics.length} complete · Earn 50 XP for each new lesson you master.</p><div class="stack">${c.topics
    .map((t, i) => {
      const p = progress(name).find((r) => r.topic === i);
      return btn(
        "learn:" + names.indexOf(name) + ":" + i,
        `<b>${i + 1}</b><strong>${t.title}</strong><small>${p?.due <= Date.now() ? "Review" : p?.done ? "Completed" : p ? "Resume" : "Start"}</small>${icon(p?.done ? "circle-check" : "chevron-right")}`,
        "topic",
      );
    })
    .join("")}</div>`;
}
const languageNotes = {
  French:
    "In “Je m’appelle Alex”, je means I. The verb s’appeler expresses what someone is called. Notice how me shortens to m’ before a vowel.",
  Spanish:
    "Spanish often leaves out the subject pronoun. In “Estoy bien”, estoy already tells you the speaker means I am. Questions use both opening and closing marks.",
  Italian:
    "Compare “Come stai?” and “Sto bene”. The verb stare changes from stai for you to sto for I. A subject pronoun is optional here.",
  Chinese:
    "In 你好吗, the final particle 吗 turns a statement into a yes-or-no question. In 我叫亚历克斯, 我 means I and 叫 introduces the name.",
  German:
    "In “Ich heiße Alex”, ich means I and heiße means am called. In “Wo ist die Schule?”, the question word wo comes before the verb ist.",
  Latin:
    "In “Mihi nomen est Alex”, mihi means to me. The expression literally says the name Alex belongs to me. In “Quid agis?”, the ending of agis signals the person you are addressing.",
};
function lesson() {
  const t = courses[name].topics[idx];
  return `${btn("course:" + names.indexOf(name), icon("chevron-left") + name, "link")}<h1>${t.title}</h1>
 <div class="panel"><div class="eyebrow">Unit ${idx + 1} · Study notes</div><p>${t.notes}</p>
 ${t.cards ? `<p>Listen, repeat and tap each card to reveal the translation.</p><div class="words">${t.cards.map((c, j) => `<div>${btn("flip:" + j, `<b>${c.word}</b>${c.sound ? "<small>" + c.sound + "</small>" : ""}<span>Reveal meaning</span>`, "flip")}${btn("hear:" + j, icon("volume-2"), "circle")}</div>`).join("")}</div>${idx === 7 ? "<p>" + languageNotes[name] + '</p><div id="builder">' + btn("build:0", icon("blocks") + " Build a sentence", "outline") + "</div>" : ""}<div id="match">${btn("match", icon("puzzle") + " Match the pairs", "outline")}</div><small>Audio depends on installed voices. Reviews return after 1, 2, 4, 8 and 16 days.</small>` : t.lab ? lab(t.lab) : "<p>Use the worked rule to solve three variations. Have a pen and paper handy.</p>"}
 <footer>${btn("quiz", "Start practice " + icon("arrow-right"))}</footer></div>`;
}
let sentence = [],
  wordStep = 0,
  phrase = 0;
function build(j) {
  phrase = j;
  const card = courses[name].topics[7].cards[j];
  sentence = name === "Chinese" ? Array.from(card.word) : card.word.split(" ");
  wordStep = 0;
  $("#builder").innerHTML =
    "<h3>Build the sentence · " +
    card.en +
    '</h3><p id="line">Pick the first word or character.</p><div class="tokens">' +
    shuffle(sentence)
      .map((s, i) => btn("piece:" + i, s, "outline"))
      .join("") +
    "</div>";
}
function piece(el) {
  if (el.textContent !== sentence[wordStep])
    return toast("Try another word or character.");
  el.disabled = true;
  wordStep++;
  $("#line").textContent = sentence
    .slice(0, wordStep)
    .join(name === "Chinese" ? "" : " ");
  if (wordStep === sentence.length)
    $("#builder").innerHTML =
      "<h3>✓ " +
      sentence.join(name === "Chinese" ? "" : " ") +
      "</h3>" +
      btn(
        "build:" + ((phrase + 1) % 4),
        phrase === 3 ? "Start again" : "Next sentence",
        "link",
      );
}
let picked;
function matching() {
  picked = null;
  const cards = courses[name].topics[idx].cards;
  $("#match").innerHTML =
    '<h3>Match each word to its meaning</h3><div class="pairs">' +
    ["word", "en"]
      .map(
        (side) =>
          "<div>" +
          shuffle(
            cards.map((card, j) =>
              btn("pair:" + side + ":" + j, card[side], "outline"),
            ),
          ).join("") +
          "</div>",
      )
      .join("") +
    '</div><p id="feedback">Choose one from each column.</p>';
}
function pair(el, side, j) {
  const prev = picked;
  $("#match .picked")?.classList.remove("picked");
  if (!prev || prev.side === side) {
    el.classList.add("picked");
    picked = { el, side, j };
    return;
  }
  picked = null;
  const cards = courses[name].topics[idx].cards;
  const correct = cards[j].word === cards[prev.j].word;
  if (correct) el.disabled = prev.el.disabled = true;
  $("#feedback").textContent = correct
    ? $("#match button:enabled")
      ? "Correct! Find the next pair."
      : "All pairs matched! You’re ready for practice."
    : "Try another pair.";
}
function lab(l) {
  return `${name === "Biology" ? anatomy(idx) : ""}<h3>Hypothesis Lab</h3><label>As ${l.input.toLowerCase()} increases, I predict the result will…
 <select id="predict"><option>Increase</option><option>Decrease</option><option>Stay constant</option></select></label>
 <div class="experiment"><div><label>${l.input} <output id="value"></output><input id="range" type="range" min="${l.min}" max="${l.max}" value="${l.min}"></label>
 ${btn("record", "Record trial", "outline")}</div><div class="reading"><small>${l.output}</small><strong id="measure"></strong></div></div>
 <div id="trials"></div><p id="conclusion">Record two different values to compare with your prediction.</p>`;
}
let trials = [];
function measure(record) {
  const l = courses[name].topics[idx].lab,
    x = Number($("#range").value),
    y = l.calc(x);
  $("#value").textContent = x + " " + l.unit;
  $("#measure").textContent = round(y);
  if (!record) return;
  if (!trials.some((t) => t.x === x)) trials.push({ x, y });
  trials.sort((a, b) => a.x - b.x);
  $("#trials").innerHTML = trials
    .map(
      (t) =>
        `<div class="row trial">${t.x} ${l.unit}<b>${round(t.y)}</b></div>`,
    )
    .join("");
  if (trials.length > 1) {
    const min = trials[0].x,
      max = trials.at(-1).x,
      peak = Math.max(1, ...trials.map((t) => t.y));
    const coords = trials.map((t) => [
      15 + (370 * (t.x - min)) / (max - min),
      103 - (93 * t.y) / peak,
    ]);
    $("#trials").insertAdjacentHTML(
      "afterbegin",
      `<figure><svg viewBox="0 0 400 120" aria-label="Recorded trials"><path d="M15 5v98h380" fill="none" stroke="#9caaba"/><polyline fill="none" stroke="#248979" stroke-width="2" points="${coords.join(" ")}"/>${coords.map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#ff692e"/>').join("")}</svg><figcaption>${l.output} versus ${l.input.toLowerCase()}</figcaption></figure>`,
    );
    const delta = trials.at(-1).y - trials[0].y,
      trend = delta > 0 ? "Increase" : delta < 0 ? "Decrease" : "Stay constant";
    $("#conclusion").textContent =
      (trend === $("#predict").value
        ? "Your prediction matches. "
        : "Reconsider your prediction. ") +
      "Observed trend across these trials — " +
      trend.toLowerCase() +
      ".";
  }
}
function quiz() {
  const q = attempt.quiz[step];
  return `<h1>${contest ? "Competition" : name + " practice"}</h1><div class="panel"><h3>Question ${step + 1} of ${attempt.quiz.length}</h3>${bar(((step + 1) * 100) / attempt.quiz.length)}
 ${q.notes ? "<p>" + q.notes + "</p>" : ""}<h2>${q.q} ${q.audio ? btn("listen", icon("volume-2"), "circle") : ""}</h2>
 <form id="answer">${q.options ? q.options.map((v) => `<label class="choice"><input required type="radio" name="answer" value="${esc(v)}">${v}</label>`).join("") : `<input name="answer" aria-label="Your answer" required maxlength="250" autocomplete="off" placeholder="${q.numeric ? "Number only, round to 2 or 3 decimals" : "Type your translation"}">`}
 <button class="primary">${step + 1 === attempt.quiz.length ? "Check answers" : "Next question"} ${icon("arrow-right")}</button></form></div>`;
}
function results() {
  const passed = result.count === answers.length;
  return `<h1>${passed ? "Excellent work!" : contest ? "Competition complete" : "Keep practicing"}</h1><div class="panel"><h2>${result.count} / ${answers.length} correct · +${result.points} XP</h2>
 ${!contest && !passed ? "<p>Review your answers and try again. A perfect score completes the lesson.</p>" : ""}
 ${attempt.quiz.map((q, i) => `<p class="trial"><b>${q.q}</b><br>${result.correct[i] ? "✓" : "✗"} ${esc(answers[i])} ${!contest && !result.correct[i] ? " · Correct answer — " + result.solutions[i] : ""}</p>`).join("")}
 ${contest ? btn("board:" + contest, "Competition results") : btn(passed ? "course:" + names.indexOf(name) : "learn:" + names.indexOf(name) + ":" + idx, passed ? "See all topics" : "Review lesson")}</div>`;
}

function eventRow(e) {
  const meeting = e.kind === "class",
    own = e.uid === state.u.id,
    open = e.start + 86400000 > Date.now() && e.points === null;
  return `<article class="panel event">${badge(e.subject)}<div><small>${e.subject} · ${esc(e.name)}</small><h3>${esc(e.title)}</h3><small>${meeting ? when(e.start) : e.points !== null ? e.points + " XP earned" : open ? "Ends " + when(e.start + 86400000) : "Closed"}</small></div><div class="actions">${meeting ? `<a class="primary" href="${own ? "https://zoom.us/meeting" : esc(e.link)}" target="_blank" rel="noopener">${own ? "Host in Zoom" : "Join Zoom"} ${icon("external-link")}</a>` : btn("board:" + e.id, "Scores", "outline") + (open ? btn("play:" + e.id, "Compete") : "")}</div></article>`;
}
function events() {
  const meeting = page === 3,
    items = state.events.filter(
      (e) => e.kind === (meeting ? "class" : "contest"),
    );
  return `<div class="row"><h1>${nav[page]}</h1>${!meeting || state.u.role === "teacher" ? btn("create", icon("plus") + (meeting ? "Invite students" : "Host competition")) : ""}</div>
 <p>${meeting ? "Zoom invitations appear here and in your notifications. Times are shown in your local time." : "Challenge your school to six questions. One attempt per person, 10 XP per correct answer. Open for 24 hours."}</p>
 <div class="stack">${items.map(eventRow).join("") || '<div class="panel">No ' + (meeting ? "class invitations" : "competitions") + " yet.</div>"}</div>`;
}
function create() {
  const meeting = page === 3;
  popup(
    meeting ? "Invite students" : "Host competition",
    `<form id="create"><label>Title<input name="title" maxlength="60" required minlength="2"></label><label>Subject${select(name)}</label>${meeting ? `<a class="link" href="https://zoom.us/meeting/schedule" target="_blank" rel="noopener">Schedule in Zoom ${icon("external-link")}</a><label>Paste the Zoom join link<input type="url" name="link" required placeholder="https://zoom.us/j/…"></label><label>Local start time<input type="datetime-local" required name="start"></label><label>Invite<select name="target">${opt(0, "Entire school")}${state.students.map((u) => opt(u.id, u.name)).join("")}</select></label>` : "<p>All school members will receive a notification.</p>"}<button class="primary">${meeting ? "Send invitation" : "Start competition"}</button></form>`,
  );
}
function ranks(rows) {
  return (
    rows
      .map(
        (r, i) =>
          `<div class="topic ${state.u.name === r.name ? "you" : ""}"><b>${rows.findIndex((v) => v.points === r.points) + 1}</b>${esc(r.name)}<strong>${r.points} XP</strong></div>`,
      )
      .join("") || '<div class="panel">No scores yet.</div>'
  );
}
import { labHome, mountLab } from "./lab.js";
function render() {
  if (!state.u) return login(auth);
  if (page === 2 && location.hash !== "#lab") history.replaceState(null, "", "#lab");
  if (page !== 2 && location.hash === "#lab") history.replaceState(null, "", location.pathname);
  const content = () => {
    switch (page) {
      case 0:
        return `<h1>Welcome back, ${esc(state.u.name.split(" ")[0])}! <span class="wave">👋</span></h1>${hero()}${cards()}`;
      case 1:
        return cards();
      case 2:
        return labHome() + cards();
      case 3:
      case 4:
        return events();
      case 5:
        return `<div class="row"><h1>Leaderboard</h1>${select(name)}</div><p>Rankings include mastered lessons and competition points.</p><div class="stack">${ranks(state.ranks.filter((r) => r.subject === name))}</div>`;
      case 6:
        return topics();
      case 7:
        return lesson();
      case 8:
        return quiz();
      case 9:
        return results();
    }
  };
  const active = page < 6 ? page : contest ? 4 : 1;
  site.innerHTML = `<aside>${logo}<nav>${nav.map((v, i) => btn("page:" + i, icon(icons[i]) + v, i === active ? "active" : "")).join("")}</nav>
 <div class="bottom">${btn("account", icon("settings-2") + "Account settings", "settings")}${btn("account", avatar + "<span>" + esc(state.u.name) + "<small>" + state.u.role + "</small></span>" + icon("chevrons-up-down"), "profile")}</div></aside>
 <div class="workspace"><header>${btn("menu", icon("menu"), "menu")}<strong>${nav[active]}</strong>
 <div class="stats"><span title="Consecutive study days">${icon("flame")}${state.streak} day${state.streak === 1 ? "" : "s"}</span><span title="Total experience points">${icon("zap")}${xp().toLocaleString()} XP</span></div>
 <button aria-label="Notifications" data-act="alerts" class="bell circle">${icon("bell")}<i ${alerts().length ? "" : "hidden"}></i></button></header>
 <main>${content()}</main></div>`;
  document.querySelectorAll(".circle,.menu").forEach((el) => {
    if (!el.ariaLabel)
      el.setAttribute(
        "aria-label",
        {
          close: "Close",
          menu: "Menu",
          listen: "Listen",
          hear: "Hear pronunciation",
        }[el.dataset.act.split(":")[0]],
      );
  });
  paint();
  if (page === 2) mountLab(api, toast);
  if (page === 7 && $("#range")) measure(false);
}
function speak(text) {
  const s = window.speechSynthesis,
    lang = courses[name].voice;
  const voice = s
    ?.getVoices()
    .find((v) => v.lang.split("-")[0] === lang.split("-")[0]);
  if (!voice) return toast("No " + name + " voice installed on this device.");
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.voice = voice;
  u.rate = 0.8;
  u.onerror = () => toast("Audio unavailable.");
  s.speak(u);
}
window.speechSynthesis?.getVoices();
async function act(el) {
  const [action, a, b] = el.dataset.act.split(":");
  switch (action) {
    case "close":
      return modal.close();
    case "account":
      return account();
    case "menu":
      return $("aside").classList.toggle("visible");
    case "signIn":
    case "signUp":
      auth = action === "signUp";
      return render();
    case "profile":
    case "logout":
      await api(action === "logout" ? "logout" : "demo", { uid: +a });
      sessionStorage.signedOut = "1";
      auth = false;
      page = 0;
      group = "All";
      contest = 0;
      name = "French";
      await refresh();
      break;
    case "alerts":
      await refresh();
      popup(
        "Notifications",
        '<div class="stack">' +
          (state.events
            .filter((e) => e.uid !== state.u.id)
            .map(eventRow)
            .join("") || "<p>No invitations yet.</p>") +
          "</div>",
      );
      await api("seen", { last: state.events[0]?.id || 0 });
      $(".bell i").hidden = true;
      return;
    case "page":
      page = +a;
      group = page === 2 ? "Sciences" : "All";
      contest = 0;
      await refresh();
      break;
    case "filter":
      group = a;
      return render();
    case "course":
      name = names[a];
      page = 6;
      contest = 0;
      break;
    case "learn":
      name = names[a];
      idx = +b;
      contest = 0;
      trials = [];
      attempt = await api("begin", { subject: name, topic: idx });
      page = 7;
      break;
    case "build":
      return build(+a);
    case "piece":
      return piece(el);
    case "match":
      return matching();
    case "pair":
      return pair(el, a, b);
    case "flip": {
      const span = el.querySelector("span");
      span.textContent =
        span.textContent === "Reveal meaning"
          ? courses[name].topics[idx].cards[a].en
          : "Reveal meaning";
      return;
    }
    case "hear":
      return speak(courses[name].topics[idx].cards[a].word);
    case "listen":
      return speak(attempt.quiz[step].audio);
    case "record":
      return measure(true);
    case "quiz":
      step = 0;
      answers = [];
      page = 8;
      break;
    case "create":
      return create();
    case "board": {
      const e = state.events.find((e) => e.id === +a);
      board = await api("board", { event: e.id, subject: e.subject });
      return popup(
        esc(e.title),
        '<div class="stack">' + ranks(board) + "</div>",
      );
    }
    case "play": {
      const e = state.events.find((e) => e.id === +a);
      attempt = await api("begin", { subject: e.subject, event: e.id });
      name = e.subject;
      contest = e.id;
      step = 0;
      answers = [];
      page = 8;
      break;
    }
  }
  modal.close();
  render();
  scrollTo(0, 0);
}
async function submit(form) {
  const data = Object.fromEntries(new FormData(form));
  if (form.id === "answer") {
    if (!data.answer.trim()) return toast("Enter an answer.");
    answers[step] = data.answer;
    if (step + 1 < attempt.quiz.length) step++;
    else {
      result = await api("finish", {
        key: attempt.key,
        subject: name,
        answers,
      });
      page = 9;
      await refresh();
    }
  } else if (form.id === "create") {
    await api("create", {
      ...data,
      kind: page === 3 ? "class" : "contest",
      target: Number(data.target),
      start: Date.parse(data.start),
    });
    modal.close();
    await refresh();
    toast(page === 3 ? "Invitation sent" : "Competition started");
  } else {
    await api(form.id, {
      ...data,
      teacher: data.role === "teacher",
      studentCode: data.code,
    });
    await refresh();
    page = location.hash === "#lab" ? 2 : 0;
    group = page === 2 ? "Sciences" : "All";
    auth = false;
  }
  render();
  scrollTo(0, 0);
}
async function guard(fn) {
  try {
    await fn();
  } catch (e) {
    toast(e.message);
    console.error(e);
  }
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!e.target.closest("aside,.menu")) $("aside")?.classList.remove("visible");
  if (el) guard(() => act(el));
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const b = e.target.querySelector("button[type=submit],button:not([type])");
  b.disabled = true;
  guard(() => submit(e.target)).finally(() => (b.disabled = false));
});
document.addEventListener("input", (e) => {
  if (e.target.id === "range") measure(false);
});
document.addEventListener("change", (e) => {
  if (e.target.id === "anatomy")
    $(".anatomy").outerHTML = anatomy(Number(e.target.value));
  if (e.target.id === "predict") {
    trials = [];
    $("#trials").innerHTML = "";
    $("#conclusion").textContent = "Record two different values.";
  }
  if (page === 5 && e.target.name === "subject") {
    name = e.target.value;
    render();
  }
});
guard(async () => {
  await refresh();
  if (!state.u && state.demo && !sessionStorage.signedOut) {
    await api("demo", { uid: 1 });
    await refresh();
  }
  if (location.hash === "#lab") {
    page = 2;
    group = "Sciences";
  }
  window.addEventListener("hashchange", () => {
    if (location.hash === "#lab" && state.u && page !== 2) {
      page = 2;
      group = "Sciences";
      contest = 0;
      render();
      scrollTo(0, 0);
    }
  });
  render();
  setInterval(async () => {
    if (!state.u || document.hidden) return;
    try {
      const fresh = await api("state");
      if (fresh.u?.id !== state.u?.id) return;
      const changed = fresh.events[0]?.id !== state.events[0]?.id;
      state = fresh;
      $(".bell i").hidden = !alerts().length;
      if (changed && alerts().length)
        toast("New invitation — " + alerts()[0].title);
      if (!modal.open && [3, 4, 5].includes(page) && changed) render();
    } catch {}
  }, 5000);
});
