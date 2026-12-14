import { experiments, designs, university, reductions } from "./experiments.js";
const safe = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const fmt = (x) => Number(x.toPrecision(7)).toString();
const grades = [
  "All levels",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "University",
];
const subjects = [
  "All fields",
  "Physics",
  "Biology",
  "Chemistry",
  "Computation",
];
const level = (r) => (university[r] ? "University" : "Grade " + parseInt(r));
const modes = ["Measured", "Simulation", "Computation"];
const source = (r, i, pages) =>
  university[r]
    ? `<a href="${university[r]}" target="_blank" rel="noopener">MIT OpenCourseWare · ${{ A: "Algorithms", S: "Computational thinking", N: "Numerical methods" }[r]} ↗</a>`
    : `<a href="https://drive.google.com/file/d/${designs[r]}/preview" target="_blank" rel="noopener">${level(r)} ${{ P: "Physics", B: "Biology", C: "Chemistry", G: "General Science", I: "Integrated Science" }[r.slice(-1)]} · reader p. ${pages[i].split(":")[1]}${r.startsWith("12") ? " (check draft status)" : ""} ↗</a>`;
const control = (id, values) =>
  `<select id="${id}" aria-label="${id === "mode" ? "Data source" : values[0]}">${values.map((v) => "<option>" + safe(v) + "</option>").join("")}</select>`;
function indexByDesign() {
  const subject = {
    B: "Biology",
    C: "Chemistry",
    P: "Physics",
    I: "Integrated Science",
    G: "General Science",
  };
  return Object.keys(designs)
    .map((ref) => {
      const page = (e) => Number(e.pages[e.refs.indexOf(ref)].split(":")[1]);
      const items = experiments
        .filter((e) => e.refs.includes(ref))
        .sort((a, b) => page(a) - page(b));
      return `<details class="design"><summary>${level(ref)} · ${subject[ref.at(-1)]} (${items.length})</summary><div>${items.map((e) => `<button class="link" data-design-id="${e.id}">p. ${page(e)} · ${safe(e.title)}</button>`).join("")}</div></details>`;
    })
    .join("");
}
export function labHome() {
  return `<section id="lab"><div class="row"><h1>Hypothesis Lab</h1><span class="labcount">${experiments.length} investigations</span></div>
 <p>Choose Hands-on for a physical practical, or explore models, recorded evidence and computation.</p>
 <div class="filters"><input type="search" id="findLab" aria-label="Search experiments" placeholder="Search experiments…">${control("field", subjects)}${control("grade", grades)}${control("kind", ["All methods", "Hands-on", "Model activity", "Records & analysis", "Raw readings", "Practice dataset", "Simulation", "Computation"])}</div>
 <details><summary>Curriculum &amp; safety notes</summary><p>Original activities linked by topic to the <a href="https://kicd.ac.ke/cbc-materials/curriculum-designs/junior-school-designs/" target="_blank" rel="noopener">KICD Junior School</a> and <a href="https://kicd.ac.ke/cbc-materials/curriculum-designs/senior-school-designs/" target="_blank" rel="noopener">Senior School</a> designs. Reader page numbers include cover pages. Grade 12 material includes drafts. Links identify the relevant design, not an official list of compulsory experiments. University activities are inspired by MIT course topics.</p><p>Work with your teacher for physical experiments. Follow your school's approved procedure and protective equipment rules. Use supplied records or the simulation for hazardous processes. Never improvise with chemicals, live circuits, specimens or flames.</p></details>
 <details id="designIndex"><summary>Browse by curriculum design and page</summary><p>One investigation can support several topics. Choose a reader page to open the notebook and its source link.</p>${indexByDesign()}</details>
 <div id="resultsCount" role="status"></div><div class="labgrid"></div></section>`;
}
export function statistics(rows) {
  const groups = new Map();
  for (const { x, y } of rows) {
    if (!groups.has(x)) groups.set(x, []);
    groups.get(x).push(y);
  }
  return [...groups]
    .sort(([a], [b]) => a - b)
    .map(([x, values]) => {
      const n = values.length,
        mean = values.reduce((a, b) => a + b, 0) / n;
      return {
        x,
        y: mean,
        n,
        sd:
          n > 1
            ? Math.sqrt(
                values.reduce((s, v) => s + (v - mean) ** 2, 0) / (n - 1),
              )
            : null,
      };
    });
}
export function fit(points) {
  if (points.length < 2) return null;
  const x = points.reduce((s, p) => s + p.x, 0) / points.length,
    y = points.reduce((s, p) => s + p.y, 0) / points.length;
  const xx = points.reduce((s, p) => s + (p.x - x) ** 2, 0);
  const yy = points.reduce((s, p) => s + (p.y - y) ** 2, 0);
  const xy = points.reduce((s, p) => s + (p.x - x) * (p.y - y), 0);
  const slope = xy / xx;
  if (!Number.isFinite(slope)) return null;
  return {
    slope,
    intercept: y - slope * x,
    r2: yy > 0 ? Math.min(1, xy ** 2 / (xx * yy)) : null,
  };
}
function plot(rows, e) {
  const pts = statistics(rows);
  if (!pts.length) return "";
  const xs = pts.map((p) => p.x),
    ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const project = (v, a, b) => (a === b ? 0.5 : (v - a) / (b - a));
  const coords = pts.map((p) => [
    85 + 410 * project(p.x, x0, x1),
    185 - 150 * project(p.y, y0, y1),
  ]);
  const chart =
    pts.length < 2 || e.category || e.y.includes("code")
      ? ""
      : `<svg class="graph" viewBox="0 0 560 236" role="img" aria-label="Mean ${safe(e.y)} against ${safe(e.x)}"><path d="M85 25v160h420" stroke="#94a3b8" fill="none"/>
 <text x="85" y="16">${safe(e.y)}</text>
 ${[0, 0.5, 1].map((f) => `<text x="79" y="${190 - f * 150}" text-anchor="end">${fmt(y0 + (y1 - y0) * f)}</text><text x="${85 + 410 * f}" y="205" text-anchor="middle">${fmt(x0 + (x1 - x0) * f)}</text>`).join("")}
 <text x="290" y="230" text-anchor="middle">${safe(e.x)}</text>
 ${e.category ? "" : `<polyline fill="none" stroke="#327eae" stroke-width="2" points="${coords.join(" ")}"/>`}
 ${coords.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#f77538"/>`).join("")}</svg>`;
  const line = chart && fit(pts);
  return (
    chart +
    (line
      ? `<details><summary>Check a straight-line fit</summary><p>Slope ${fmt(line.slope)} · Intercept ${fmt(line.intercept)} · R² ${line.r2 === null ? "undefined" : fmt(line.r2)}</p><small>Least squares using the mean at each setting. Check the shape first. Two distinct points alone cannot establish a linear relationship.</small></details>`
      : "") +
    `<div class="tablewrap"><table><thead><tr><th>${safe(e.x)}</th><th>Repeats</th><th>Mean · ${safe(e.y)}</th><th>Sample SD</th></tr></thead><tbody>${pts.map((p) => `<tr><td>${fmt(p.x)}</td><td>${p.n}</td><td>${fmt(p.y)}</td><td>${p.sd === null ? "—" : fmt(p.sd)}</td></tr>`).join("")}</tbody></table></div>`
  );
}
function download(e, data) {
  const csv = (rows) =>
    rows
      .map((row) =>
        row
          .map(
            (v) =>
              '"' +
              (typeof v === "string" && /^\s*[=+@-]/.test(v) ? "'" : "") +
              String(v).replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n");
  const content = csv([
    [e.title],
    ["Hypothesis", data.hypothesis],
    ["Controls", data.controls],
    ["Conclusion", data.conclusion],
    [
      "Method",
      "Series",
      e.x,
      e.y,
      "Observation",
      ...(reductions[e.id]?.labels || []),
    ],
    ...data.rows.map((r) => [
      r.mode,
      r.series || "",
      r.x,
      r.y,
      r.note,
      ...(reductions[e.id] ? r.raw || ["", ""] : []),
    ]),
  ]);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff", content], { type: "text/csv;charset=utf-8" }),
  );
  a.download = e.id + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
export function mountLab(api, toast) {
  const root = document.querySelector("#lab");
  const $ = (s) => root.querySelector(s);
  const filters = ["#findLab", "#field", "#grade", "#kind"];
  let savedFilters = ["", subjects[0], grades[0], "All methods"];
  function list() {
    for (const [i, id] of filters.entries()) {
      $(id).value = savedFilters[i];
      $(id).oninput = search;
    }
    search();
  }
  function search() {
    savedFilters = filters.map((id) => $(id).value);
    const [q, subject, grade, method] = savedFilters;
    const visible = experiments.filter(
      (e) =>
        (subject === subjects[0] || e.subject === subject) &&
        (grade === grades[0] || e.refs.some((r) => level(r) === grade)) &&
        (method === "All methods" ||
          method === e.format ||
          (method === "Raw readings" && reductions[e.id]) ||
          (method === "Practice dataset" && e.example) ||
          (method === "Simulation" && e.run && e.subject !== "Computation") ||
          (method === "Computation" && e.subject === "Computation")) &&
        [e.title, e.x, e.y, e.method, e.subject]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    );
    $("#resultsCount").textContent = visible.length
      ? visible.length + " matching experiments"
      : "No matching experiments. Try another level or field.";
    $(".labgrid").innerHTML = visible
      .map(
        (e) =>
          `<button data-open="${e.id}" class="labcard ${e.subject}"><small>${e.subject} · ${[...new Set(e.refs.map(level))].join(", ")}</small><strong>${safe(e.title)}</strong><span>${safe(e.x)} → ${safe(e.y)}</span><b>${safe(e.format)}${e.run && e.subject !== "Computation" ? " + simulation" : ""} ↗</b></button>`,
      )
      .join("");
  }
  list();
  root.onclick = async (ev) => {
    const button = ev.target.closest("[data-open],[data-design-id]");
    if (!button) return;
    button.disabled = true;
    const id = button.dataset.open || button.dataset.designId;
    try {
      const book = await api("notebook", { id });
      if (root.isConnected && button.isConnected)
        open(
          experiments.find((e) => e.id === id),
          book,
        );
    } catch (err) {
      toast(err.message);
    } finally {
      button.disabled = false;
    }
  };
  function open(e, book) {
    const data = book.data || {
      hypothesis: "",
      controls: "",
      conclusion: "",
      rows: [],
    };
    const reduction = reductions[e.id];
    const compute = e.subject === "Computation";
    const methods = compute ? [modes[2]] : modes.slice(0, e.run ? 2 : 1);
    root.innerHTML = `<button class="link" id="catalog">← All experiments</button><h1>${safe(e.title)}</h1>
 <div class="refs">${e.refs.map((r, i) => source(r, i, e.pages)).join(" · ")}</div>
 <div class="labdesk"><div class="panel"><div class="eyebrow">01 · ${safe(e.format)}</div><h3>How does ${safe(e.y)} vary with ${safe(e.x)}?</h3>
 <p>${safe(e.method)}</p>${compute ? "" : "<small>Only collect physical data under teacher supervision. For demonstrations, enter readings provided by your teacher.</small>"}
 <label>Hypothesis<textarea id="hypothesis" maxlength="2000" placeholder="I predict … because …"></textarea></label>
 <label>Controls and equipment<textarea id="controls" maxlength="2000" placeholder="What stays the same? How will you measure?"></textarea></label></div>
 <div class="panel"><div class="eyebrow">02 · Experiment</div>
 <label>Data source${control("mode", methods)}</label><p id="model"></p>
 ${
   reduction
     ? `<div id="pairBox"><label class="togglePair"><input type="checkbox" id="pair"> Calculate ${safe(e[reduction.axis])} from raw readings</label>
 <div id="pairValues" hidden><small>${safe(reduction.rule)}</small>
 ${reduction.labels.map((label, i) => "<label>" + safe(label) + '<input type="number" step="any" required id="raw' + i + '"></label>').join("")}
 <output id="pairHint" role="status"></output></div></div>`
     : ""
 }
 <div class="inputs"><label>${safe(e.x)}<input type="number" step="any" id="x" required></label>
 <label id="manual">${safe(e.y)}<input type="number" step="any" id="y" required></label></div>
 <div id="watch"><output id="seconds">0.00 s</output> <button class="outline" id="timeTrial">Start timer</button> <button class="link" id="resetTimer">Reset</button></div>
 <label>Series or group (optional)<input id="series" maxlength="50" placeholder="For example, control or shaded"></label>
 <label>Observation<input id="note" maxlength="240" placeholder="Colour, conditions or anomalies"></label>
 <button class="primary" id="recordLab"></button><p id="latest" role="status"></p><div id="instrument"></div></div></div>
 ${e.example ? `<details class="practiceSet"><summary>Try a practice dataset · illustrative values</summary><p>These are invented examples for independent study. Keep them separate from your own observations.</p><p>${safe(e.example.question)}</p><div class="tablewrap"><table><thead><tr><th>${safe(e.x)}</th><th>${safe(e.y)}</th></tr></thead><tbody>${e.example.rows.map((r) => "<tr><td>" + r.x + "</td><td>" + r.y + "</td></tr>").join("")}</tbody></table></div><details><summary>Check the means and spread</summary>${plot(e.example.rows, e)}</details></details>` : ""}
 <div class="panel"><div class="row"><div class="eyebrow">03 · Results & analysis</div><button class="outline" id="exportLab">Export CSV</button></div>
 <div id="readings"></div><p>Use the spread of repeats to judge precision. Sample SD needs at least two readings at the same setting. Compare each data source separately.</p><label>Conclusion and limitations<textarea id="conclusionLab" maxlength="2000" placeholder="Use numbers from your trials. Does the evidence support your hypothesis? What could affect your results?"></textarea></label>
 <footer><button id="saveLab" class="primary">Save notebook</button> <small id="statusLab" role="status"></small></footer></div>`;
    scrollTo(0, 0);
    const saveButton = $("#saveLab"),
      status = $("#statusLab");
    let dirty = false,
      busy = false,
      version = 0;
    function changed() {
      dirty = true;
      version++;
      $("#statusLab").textContent = "Unsaved changes";
    }
    async function save() {
      if (busy) return;
      const current = version;
      busy = true;
      saveButton.disabled = true;
      try {
        const result = await api("notebook", {
          id: e.id,
          data,
          revision: book.revision,
        });
        book.revision = result.revision;
        dirty = current !== version;
        status.textContent = dirty
          ? "Unsaved changes"
          : "Saved to your account";
      } catch (err) {
        status.textContent = err.message;
        toast(err.message);
      } finally {
        busy = false;
        saveButton.disabled = false;
      }
      if (dirty && current !== version) save();
    }
    for (const key of ["hypothesis", "controls", "conclusion"]) {
      const field = $(key === "conclusion" ? "#conclusionLab" : "#" + key);
      field.value = data[key];
      field.oninput = () => {
        data[key] = field.value;
        changed();
      };
      field.onchange = save;
    }
    $("#saveLab").onclick = save;
    $("#exportLab").onclick = () => download(e, data);
    $("#catalog").onclick = () => {
      if (
        dirty &&
        !busy &&
        !confirm("Leave without saving your latest changes?")
      )
        return;
      reset();
      root.innerHTML = labHome()
        .split('<section id="lab">')[1]
        .split("</section>")[0];
      list();
      scrollTo(0, 0);
    };
    let started = 0,
      elapsed = 0,
      frame;
    function tick() {
      if (!root.isConnected || !$("#seconds")) return;
      $("#seconds").textContent =
        (
          (elapsed + (started ? performance.now() - started : 0)) /
          1000
        ).toFixed(2) + " s";
      if (started) frame = requestAnimationFrame(tick);
    }
    function reset() {
      started = elapsed = 0;
      cancelAnimationFrame(frame);
      tick();
      $("#timeTrial").textContent = "Start timer";
    }
    $("#timeTrial").onclick = () => {
      if (started) {
        elapsed += performance.now() - started;
        started = 0;
        cancelAnimationFrame(frame);
        $("#timeTrial").textContent = "Resume";
      } else {
        started = performance.now();
        $("#timeTrial").textContent = "Stop timer";
      }
      tick();
    };
    $("#resetTimer").onclick = reset;
    function paired() {
      return reduction && $("#pair").checked && $("#mode").value === modes[0];
    }
    function recalculate() {
      if (!paired()) return;
      const a = $("#raw0").valueAsNumber,
        b = $("#raw1").valueAsNumber;
      const x = $("#x").valueAsNumber;
      const valid =
        Number.isFinite(a) && Number.isFinite(b) && reduction.valid(a, b, x);
      const result = valid ? reduction.calculate(a, b, x) : NaN;
      const ok = Number.isFinite(result) && Math.abs(result) <= 1e15;
      $("#" + reduction.axis).value = ok ? String(result) : "";
      $("#pairHint").textContent = ok
        ? e[reduction.axis] + " = " + fmt(result)
        : "Enter a valid pair and any required setting.";
      return ok;
    }
    function toggleRaw() {
      const input = $("#" + reduction.axis);
      input.readOnly = paired();
      input.value = "";
      $("#pairValues").hidden = !paired();
      recalculate();
    }
    if (reduction) {
      $("#pair").onchange = toggleRaw;
      for (const id of ["#raw0", "#raw1", "#x"]) $(id).oninput = recalculate;
    }
    function mode() {
      const manual = $("#mode").value === modes[0];
      if (reduction) {
        $("#pairBox").hidden = !manual;
        toggleRaw();
      }
      $("#manual").hidden = !manual;
      $("#watch").hidden = !manual;
      reset();
      $("#model").textContent = manual
        ? e.format === "Records & analysis"
          ? "Use recorded evidence from class. Practice data below, where available, are fictional."
          : "Enter observed values. Repeat a setting to estimate variability."
        : (compute ? "Run the algorithm on this device. " : e.model + " ") +
          "Input range " +
          e.min +
          " to " +
          e.max +
          ".";
      $("#x").value = manual ? "" : e.initial;
      $("#x").step = !manual && e.integer ? "1" : "any";
      $("#x").min = manual ? -1e15 : e.min;
      $("#x").max = manual ? 1e15 : e.max;
      $("#y").value = "";
      $("#latest").textContent = "";
      $("#instrument").innerHTML = "";
      recalculate();
      $("#recordLab").textContent = manual
        ? "Record measurement"
        : compute
          ? "Run computation"
          : "Run simulation";
    }
    $("#mode").onchange = mode;
    mode();
    function display() {
      $("#readings").innerHTML = data.rows.length
        ? methods
            .flatMap((m) =>
              [
                ...new Set(
                  data.rows
                    .filter((r) => r.mode === m)
                    .map((r) => r.series || ""),
                ),
              ].map((series) => ({ m, series })),
            )
            .map(({ m, series }) => {
              const rows = data.rows.filter(
                (r) => r.mode === m && (r.series || "") === series,
              );
              if (!rows.length) return "";
              return `<h3>${m}${series ? " · " + safe(series) : ""} · ${rows.length} ${rows.length === 1 ? "trial" : "trials"}</h3><div class="tablewrap"><table><thead><tr><th>${safe(e.x)}</th><th>${safe(e.y)}</th><th>Observation</th><th></th></tr></thead><tbody>${rows.map((r) => `<tr><td>${fmt(r.x)}</td><td>${fmt(r.y)}</td><td>${safe(r.note)}${r.raw && reduction ? '<small class="rawLine">' + reduction.labels.map((l, i) => safe(l) + " = " + safe(r.raw[i])).join(" · ") + "</small>" : ""}</td><td><button data-remove="${data.rows.indexOf(r)}" class="link">Remove</button></td></tr>`).join("")}</tbody></table></div>${plot(rows, e)}`;
            })
            .join("")
        : "<p>Record your first trial. Compare at least two settings and repeat each one.</p>";
    }
    $("#readings").onclick = (ev) => {
      const index = ev.target.dataset.remove;
      if (index !== undefined && confirm("Remove this trial?")) {
        data.rows.splice(+index, 1);
        changed();
        display();
        save();
      }
    };
    $("#recordLab").onclick = () => {
      if (!data.hypothesis.trim()) {
        $("#hypothesis").focus();
        return toast("Write your prediction before collecting data.");
      }
      if (data.rows.length >= 100)
        return toast("Notebook limit reached. Export your observations.");
      const mode = $("#mode").value;
      if (paired() && !recalculate())
        return toast("Check your raw readings and setting.");
      if (
        !$("#x").reportValidity() ||
        (mode === modes[0] && !$("#y").reportValidity())
      )
        return;
      const x = $("#x").valueAsNumber,
        y = mode === modes[0] ? $("#y").valueAsNumber : e.run(x);
      if (!Number.isFinite(y) || Math.abs(y) > 1e15)
        return toast("Check your reading.");
      const raw = paired()
        ? [$("#raw0").valueAsNumber, $("#raw1").valueAsNumber]
        : undefined;
      data.rows.push({
        mode,
        x,
        y,
        raw,
        series: $("#series").value.trim(),
        note: $("#note").value,
      });
      if (raw) {
        $("#raw0").value = "";
        $("#raw1").value = "";
        recalculate();
      }
      $("#latest").textContent = e.y + " = " + fmt(y);
      $("#instrument").innerHTML =
        mode === "Simulation" ? apparatus(e.id, x, y) : "";
      $("#note").value = "";
      $("#y").value = "";
      changed();
      display();
      save();
    };
    display();
  }
}
function apparatus(id, x, y) {
  let shape = "";
  const label = (x, y, t) =>
    `<text x="${x}" y="${y}" fill="#204366" font-size="12" text-anchor="middle">${t}</text>`;
  const liquid = (x, width, height, colour = "#70cfdb") =>
    `<rect x="${x}" y="${145 - height}" width="${width}" height="${height}" fill="${colour}"/><path d="M${x} 15V145h${width}V15" fill="none" stroke="#386183" stroke-width="3"/>`;
  if (id === "spring") {
    const extension = 48 + 9 * y;
    shape =
      `<path d="M90 14H210M150 14 ${Array.from({ length: 12 }, (_, i) => "L" + (i % 2 ? 161 : 139) + " " + (14 + ((i + 1) * extension) / 12)).join(" ")}L150 ${20 + extension}" stroke="#366095" stroke-width="3" fill="none"/><rect x="128" y="${extension + 20}" width="44" height="20" rx="5" fill="#fc8846"/>` +
      label(225, extension + 20, fmt(x) + " N");
  }
  if (id === "pendulum") {
    const len = 25 + 0.5 * x;
    shape =
      `<path d="M90 14H210" stroke="#325a80" stroke-width="4"/><g><animateTransform attributeName="transform" type="rotate" values="-7 150 14;7 150 14;-7 150 14" dur="${y}s" calcMode="spline" keyTimes="0;0.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" repeatCount="indefinite"/><path d="M150 14v${len}" stroke="#345c82" stroke-width="2"/><circle cx="150" cy="${14 + len}" r="10" fill="#f6793e"/></g>` +
      label(217, 45, x + " cm");
  }
  if (id === "snell") {
    const pos = (a) => [
      72 * Math.sin((a * Math.PI) / 180),
      72 * Math.cos((a * Math.PI) / 180),
    ];
    const [dx, dy] = pos(x),
      [rx, ry] = pos(y);
    shape =
      `<rect x="0" y="80" width="300" height="80" fill="#b1e1ea"/><path d="M150 0V160" stroke="#376988" stroke-dasharray="4 4"/><path d="M${150 - dx} ${80 - dy}L150 80l${rx} ${ry}" stroke="#da4c22" stroke-width="3" fill="none"/>` +
      label(50, 25, "Air") +
      label(50, 135, "Glass");
  }
  if (id === "boyle")
    shape =
      liquid(99, 102, x, "#ffdfaa") +
      `<path d="M99 ${145 - x}h102" stroke="#386183" stroke-width="9"/>` +
      label(150, 163, fmt(x) + " mL");
  if (id === "titration")
    shape =
      liquid(57, 55, 116 - 2 * y) +
      liquid(167, 85, x * 1.8, "#ffc3b6") +
      label(84, 164, "Base") +
      label(208, 164, "Acid aliquot");
  if (id === "waterpressure")
    shape =
      liquid(50, 200, 110) +
      `<path stroke="#1a5360" stroke-width="3" d="M150 10V${35 + x}"/><circle fill="#f87a40" cx="150" cy="${35 + x}" r="7"/>`;
  if (id === "ohm")
    shape =
      `<path fill="none" stroke="#386183" stroke-width="3" d="M70 80V35H230V130H70V94M50 80h40M59 94h22"/><circle cx="230" cy="85" r="22" fill="white" stroke="#386183" stroke-width="3"/><rect x="115" y="22" width="70" height="26" rx="5" fill="#ffcb89"/>` +
      label(150, 39, "100 Ω") +
      label(230, 89, fmt(y) + " mA") +
      label(34, 65, fmt(x) + " V");
  if (id === "decay")
    shape = Array.from(
      { length: 100 },
      (_, i) =>
        `<circle cx="${87 + (i % 10) * 14}" cy="${18 + Math.floor(i / 10) * 14}" r="5" fill="${i < y ? "#16887c" : "#d4dfea"}"/>`,
    ).join("");
  if (id === "traits" || id === "isotopes")
    shape =
      `<rect x="20" y="58" width="260" height="35" fill="#ffbe79"/><rect x="20" y="58" width="${2.6 * (id === "traits" ? y : x)}" height="35" fill="#418ab0"/>` +
      label(
        150,
        120,
        id === "traits" ? "Blue · dominant phenotype" : "Blue · isotope 37",
      );
  return shape
    ? `<svg viewBox="0 0 300 175" role="img" aria-label="Schematic of this simulated trial">${shape}</svg><small>Simulation diagram · schematic</small>`
    : "";
}
