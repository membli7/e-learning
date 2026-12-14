const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const cloud = (x, y, s) =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="#fffdf6" d="M0 0q2-9 21-10q8-18 25-15c10-35 58-34 63 4q19-10 31 10q24 0 27 11Z"/>`;
function block(x, y, w, wall, roof = "#436186") {
  return `<g transform="translate(${x} ${y})"><path fill="${wall}" d="M0 0h${w}v105H0z"/><path fill="#c5754a" d="M8-27h6v22H8zM${w - 16}-23h5v16h-5z"/><path d="M-3 0l7-18h${w - 8}l7 18Z" fill="${roof}"/><path d="M0 1h${w}M0 24h${w}M0 47h${w}" stroke="#b9775f" stroke-width="2"/>
${repeat(Math.floor(w / 13), (i) => `<g transform="translate(${6 + 13 * i} 0)"><path fill="#fff0cf" d="M-2-4v-8l4-4 5 4v8Z"/><path fill="#40577a" d="M0-4v-7h4v7Z M0 6h5v12H0zM0 29h5v12H0zM0 52h5v12H0z"/><path stroke="#324873" d="M-2 14h9m-9 4h9m-9 18h9m-9 5h9"/></g>`)}
<path fill="#9f5250" opacity=".18" d="M${w - 10} 0h10v75h-10z"/></g>`;
}
function tree(x, y, s, i) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${["#368881", "#287371", "#558f62", "#e28638"][i % 4]}" d="M0 0c-25 3-35-23-20-38-7-21 5-32 10-34q11-24 24-3q17 8 12 29c24 23 3 47-26 46Z"/><path fill="${["#7eb05d", "#4c9e7b", "#a5bb50", "#ffb744"][i % 4]}" d="M-21-38q-9-22 11-34q10-23 24-3l4 4q-12 0-14 20q-12 0-10 16q-16 3-16 21q-10-14 1-24"/><path stroke="#274c55" stroke-width="3" fill="none" d="M2 15L0-48M1-12l15-21M1-25l-12-14"/></g>`;
}
export const paris = `<svg class="paris" viewBox="0 0 700 300" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
<defs><linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".29" stop-color="white"/></linearGradient><mask id="blend"><rect width="700" height="300" fill="url(#fade)"/></mask>
<pattern id="iron" width="16" height="13" patternUnits="userSpaceOnUse"><path d="M0 0l16 13M0 13L16 0" stroke="#f4b486" stroke-width="1.1"/></pattern></defs>
<g mask="url(#blend)"><circle cx="479" cy="102" r="65" fill="#ffcd67"/>
${cloud(86, 103, 0.88)}${cloud(490, 105, 1.28)}${cloud(276, 143, 0.62)}${cloud(5, 187, 1.1)}
<g fill="none" stroke="#345374" stroke-width="2.5" stroke-linecap="round"><path d="M201 57q9 0 13 7q3-10 14-12M239 43q6 0 10 5q2-7 10-9M272 71q5-1 9 4q1-6 8-8M524 42q7 0 11 6q4-8 11-8"/></g>
<path fill="#96c5db" d="M0 226q64-47 141-43t135 0q120-32 236-8t190-39v130H0"/>
<g fill="#779fbe">${repeat(40, (i) => `<rect x="${i * 18}" y="${165 + ((i * 37) % 42)}" width="19" height="70"/>`)}
<path d="M260 176v-19h4q0-18 14-23l3-17 2 17q14 5 14 23h4v19z"/></g>
<g transform="translate(394 0)" fill="#394463">
<path d="M-2 35V15h4v20M-6 44v-9H6v9M-9 42H9v5H-9z"/>
<path id="tower" fill-rule="evenodd" d="M-5 46H5Q11 167 78 235H49Q0 161-49 235H-78Q-11 167-5 46M0 80L-11 143H11ZM-16 153L-31 187H31L16 153Z"/>
<use href="#tower" fill="url(#iron)" style="fill:url(#iron)"/>
<path d="M-27 142H27v8h-54zM-50 184H50v9H-50Z"/><path stroke="#bc795f" stroke-width="3" d="M-27 143H27M-50 186H50M-6 45H6"/>
</g>
${block(114, 205, 65, "#ffddad")}${block(177, 189, 58, "#fff1cc")}${block(229, 207, 53, "#fac594")}
${block(476, 187, 58, "#f8c593")}${block(522, 163, 82, "#ffebc6")}${block(599, 132, 69, "#f5ad7f")}${block(650, 144, 64, "#ffe5b3")}
${repeat(23, (i) => tree(74 + i * 29, 235, 0.25 + ((i * 7) % 13) / 40, i))}
<path fill="#62accf" d="M0 235h700v65H0z"/><path fill="#3b5874" fill-rule="evenodd" d="M70 229H600v37h-66q-54-54-108 0h-18q-54-54-108 0h-18q-54-54-108 0H70Z"/>
<path fill="#ffca8b" d="M70 226h530v7H70z"/><path stroke="#fff2ce" stroke-width="3" d="M221 280h55m49-5h75m-30 13h69m-142 6h36m38-32h15m76 9h33"/>
<path fill="#496179" d="M700 223L436 300h264Z"/><path fill="#f2b27c" d="M700 213L413 300h46l241-69Z"/>
${tree(560, 247, 0.8, 2)}${tree(607, 232, 1.15, 0)}${tree(673, 230, 1.48, 1)}${tree(697, 248, 0.98, 3)}
${tree(126, 274, 1.16, 0)}${tree(173, 273, 0.85, 2)}${tree(212, 285, 0.7, 1)}
<path fill="#235766" d="M0 300v-69q28-28 47-4q21-11 40 12q44-9 56 28q36-9 45 16q35-14 52 17M502 300q20-25 52-20q19-37 59-20q15-31 46-18q14-21 41-14v72"/>
<path fill="#36867a" d="M544 300q23-22 49-12q25-40 51-16q27-29 56-11v39Z"/>
<g transform="translate(536 253)" fill="#263950"><path d="M-3 0l2-59H1L3 0Z M-5-55l-5-21H10L5-55Z M-13-76L0-87L13-76Z"/><path fill="#fff1bd" d="M-6-73H6L3-59H-3Z"/></g>
</g></svg>`;
export function art(name) {
  const drawings = {
    Physics:
      '<g fill="none" stroke="#7542b5" stroke-width="4">' +
      [0, 60, 120]
        .map(
          (a) =>
            '<ellipse cx="75" cy="70" rx="63" ry="22" transform="rotate(' +
            a +
            ' 75 70)"/>',
        )
        .join("") +
      '</g><circle cx="75" cy="70" r="16" fill="#9b68df"/><circle cx="70" cy="65" r="6" fill="#caadff"/><circle cx="19" cy="60" r="8" fill="#f89944"/><circle cx="100" cy="18" r="8" fill="#9969ed"/><circle cx="97" cy="122" r="8" fill="#5b3b98"/>',
    "Pure Mathematics":
      '<g transform="rotate(14 80 65)"><rect x="49" y="10" width="78" height="115" rx="12" fill="#c26938"/><rect x="44" y="8" width="78" height="111" rx="12" fill="#ff994a"/><rect x="53" y="18" width="60" height="29" rx="4" fill="#4a4250"/><path d="M58 40l18-17h17L75 40" fill="#686270"/>' +
      repeat(
        9,
        (i) =>
          `<rect x="${54 + 21 * (i % 3)}" y="${55 + 20 * Math.floor(i / 3)}" width="16" height="15" rx="4" fill="${i === 8 ? "#5e4d63" : "#fff2cb"}"/>`,
      ) +
      "</g>",
    Chemistry:
      '<path fill="#fbffff" stroke="#298e8a" stroke-width="5" d="M52 14h46v9h-6v31l37 59q3 13-12 13H33q-15 0-11-14l36-58V23h-6Z"/><path fill="#37b99c" d="M51 78q13-9 24 0t23 0l24 39H28Z"/><g fill="#a2f5df"><circle cx="64" cy="94" r="6"/><circle cx="79" cy="106" r="4"/><circle cx="86" cy="67" r="5"/></g>',
    Biology:
      '<path fill="#67ae54" d="M37 105Q7 49 127 12Q143 124 37 105"/><path stroke="#236855" stroke-width="5" fill="none" d="M20 128L110 38M47 98l8-34M64 80l36-5"/>',
    Statistics:
      '<path stroke="#c65a89" stroke-width="26" d="M36 122V79M76 122V52M116 122V20"/>',
  };
  const book = `<g transform="rotate(-13 75 72)">${["#234785", "#f57645", "#4382dd"].map((c, i) => `<g transform="translate(${i === 1 ? 8 : 0} ${94 - i * 32})"><path fill="${c}" d="M20 0l27-15h82v28l-29 16H20q-17-14 0-29"/><path fill="#ffefd3" d="M100 4l27-15V9l-27 16Z"/><path fill="#fff" opacity=".25" d="M20 0l27-15h82L100 1Z"/><path stroke="#ffda85" stroke-width="4" d="M31 4v21M40 4v21M84 4v21"/></g>`).join("")}</g>`;
  return `<svg aria-hidden="true" class="drawing" viewBox="0 0 150 140"><circle cx="76" cy="73" r="62" fill="currentColor" opacity=".09"/><path fill="currentColor" d="M15 21l3 8 8 3-8 2-3 9-3-9-8-2 8-3zM136 90l3 6 6 3-6 2-3 7-2-7-7-2 7-3Z"/>${drawings[name] || book}</svg>`;
}

const systems = [
  [
    "Heart",
    "Follow oxygen-rich blood from the lungs into the left atrium, through the left ventricle and out into the aorta. Blood returning from the body enters the right side and goes to the lungs.",
    '<path fill="#da4556" d="M124 146Q97 122 111 113Q119 109 125 117Q135 106 142 118Q148 132 124 146"/>',
  ],
  [
    "Lungs",
    "The diaphragm contracts and moves down during inhalation. Air flows into branching airways. Oxygen passes from tiny air sacs into the blood while carbon dioxide moves in the opposite direction.",
    '<path d="M120 73v29l-19 19m19-19 19 19" stroke="#4293c6" stroke-width="6" fill="none"/><path fill="#6cafe1" d="M114 99Q86 100 87 150Q118 149 114 99M126 99Q154 100 153 150Q122 149 126 99"/>',
  ],
  [
    "Upper arm",
    "Biceps and triceps work as a pair. The biceps contracts to bend the elbow. The triceps contracts to straighten it. Feel the change in your upper arm as you bend and straighten your elbow.",
    '<path d="M78 106L62 164" stroke="#eee" stroke-width="8"/><ellipse cx="64" cy="135" rx="8" ry="28" transform="rotate(14 64 135)" fill="#d96540"/>',
  ],
  [
    "Eye",
    "Light enters through the cornea and passes through the pupil. The iris changes the pupil size. The lens helps bring an image into focus on the retina. The optic nerve carries signals to the brain.",
    '<ellipse cx="132" cy="47" rx="8" ry="5" fill="white"/><circle cx="132" cy="47" r="4" fill="#2b8e95"/><circle cx="132" cy="47" r="2" fill="#15263c"/>',
  ],
  [
    "Nervous system",
    "The brain and spinal cord form the central nervous system. Peripheral nerves link it to the rest of the body. Sensory neurons carry information in and motor neurons carry commands to muscles.",
    '<g fill="none" stroke="#9e64c6" stroke-width="4"><path d="M120 34V216M42 219L78 104L120 92L162 104L198 219M99 279L120 211L141 279"/></g><path fill="#af88de" d="M102 34q-1-15 15-18q19-2 22 15l-10 7-19-1Z"/>',
  ],
  [
    "Kidneys",
    "Two kidneys sit toward the back of the abdomen. Blood passes through many tiny filtering units. Useful substances and much of the water return to the bloodstream. Urine travels to the bladder.",
    '<path fill="#a44258" d="M105 172c-17-13-24 23-10 25q10 1 7-10q11-7 3-15M135 172c17-13 24 23 10 25q-10 1-7-10q-11-7-3-15"/>',
  ],
  [
    "Small intestine",
    "After leaving the stomach, food mixes with digestive fluids. Most nutrient absorption occurs along the small intestine. Folds and villi give it a large internal surface area.",
    '<path fill="none" stroke="#ed915b" stroke-width="8" stroke-linecap="round" d="M105 183h27q13 0 0 11h-24q-13 0 0 11h24q10 0 0 11h-24"/>',
  ],
  [
    "Blood vessels",
    "Arteries carry blood away from the heart. Veins carry it back. Networks of tiny capillaries allow materials to move between tissues and the blood. The lines here illustrate the two directions of circulation.",
    '<path d="M122 126L122 96L162 108L199 222M122 126V214L142 277M122 120L76 108L40 222M122 214L96 277" stroke="#d95a52" stroke-width="4" fill="none"/><path d="M116 130V102L80 112L46 222M116 130V214L91 277M116 112L157 112L193 222M116 214L136 277" stroke="#4182bd" stroke-width="4" fill="none"/>',
  ],
];
export function anatomy(i) {
  const [label, detail, shape] = systems[i];
  return `<section class="anatomy"><svg viewBox="0 0 240 290" aria-label="${label} location"><g fill="#dfb9a1" stroke="#bf8d75" stroke-width="1.5"><path d="M109 64v16L79 90Q65 94 61 117L29 222Q35 235 48 225L81 139L86 193Q74 233 81 280H111L120 231L129 280H159Q166 233 154 193L159 139L192 225Q205 235 211 222L179 117Q175 94 161 90L131 80V64Z"/><ellipse cx="120" cy="41" rx="26" ry="33"/></g><g fill="#66463e"><circle cx="108" cy="47" r="2"/><circle cx="132" cy="47" r="2"/></g>${shape}</svg><div><small>Explore anatomy · simplified front view</small><h3>${label}</h3><p>${detail}</p><select id="anatomy" aria-label="Explore another system">${systems.map(([s], j) => '<option value="' + j + '" ' + (i === j ? "selected" : "") + ">" + s + "</option>").join("")}</select></div></section>`;
}
