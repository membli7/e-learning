export const courses = {};
const units = [
  "Greetings & goodbyes",
  "Polite expressions",
  "People & family",
  "Food & drink",
  "Around town",
  "Colors",
  "Numbers",
  "Daily conversations",
];
const english =
  "Hello|Good evening|Goodbye|Good morning|Thank you|Please|Yes|No|Mother|Father|Friend (male)|Sister|Bread|Water|Milk|Apple|School|House|Street|Market|Red|Blue|Green|White|One|Two|Three|Four|How are you?|I am well|My name is Alex|Where is the school?";
function language(name, flag, voice, color, words, reading) {
  let list = words.split("|"),
    meanings = english.split("|");
  if (name === "French") meanings[0] = "Hi (informal)";
  courses[name] = {
    flag,
    voice,
    color,
    group: "Languages",
    topics: units.map((title, i) => ({
      title,
      notes: [
        "Greet a classmate, then say goodbye. Notice how greetings change with the time of day.",
        "Practice asking politely and responding to a simple request.",
        "Name someone in your family. Learn nouns with their articles where given.",
        "Imagine ordering breakfast. Say each item before revealing its meaning.",
        "Describe a walk through town. Recall each place without looking at the translation.",
        "Look around you and name an object of each color. The forms here are dictionary or masculine singular forms.",
        "Count four objects aloud, then count backwards.",
        "Take both sides of a short conversation. Ask a question, answer it and introduce yourself.",
      ][i],
      cards: list
        .slice(i * 4, i * 4 + 4)
        .map((word, j) => ({
          word,
          en: meanings[i * 4 + j],
          sound: reading?.split("|")[i * 4 + j],
        })),
    })),
  };
}
language(
  "French",
  "fr",
  "fr-FR",
  "#3677ea",
  "Salut|Bonsoir|Au revoir|Bonjour|Merci|S’il vous plaît|Oui|Non|La mère|Le père|Un ami|La sœur|Le pain|L’eau|Le lait|La pomme|L’école|La maison|La rue|Le marché|Rouge|Bleu|Vert|Blanc|Un|Deux|Trois|Quatre|Comment ça va ?|Je vais bien|Je m’appelle Alex|Où est l’école ?",
);
language(
  "Spanish",
  "es",
  "es-ES",
  "#f19924",
  "Hola|Buenas noches|Adiós|Buenos días|Gracias|Por favor|Sí|No|La madre|El padre|Un amigo|La hermana|El pan|El agua|La leche|La manzana|La escuela|La casa|La calle|El mercado|Rojo|Azul|Verde|Blanco|Uno|Dos|Tres|Cuatro|¿Cómo estás?|Estoy bien|Me llamo Alex|¿Dónde está la escuela?",
);
language(
  "Italian",
  "it",
  "it-IT",
  "#17a477",
  "Ciao|Buonasera|Arrivederci|Buongiorno|Grazie|Per favore|Sì|No|La madre|Il padre|Un amico|La sorella|Il pane|L’acqua|Il latte|La mela|La scuola|La casa|La strada|Il mercato|Rosso|Blu|Verde|Bianco|Uno|Due|Tre|Quattro|Come stai?|Sto bene|Mi chiamo Alex|Dov’è la scuola?",
);
language(
  "German",
  "de",
  "de-DE",
  "#d55549",
  "Hallo|Guten Abend|Auf Wiedersehen|Guten Morgen|Danke|Bitte|Ja|Nein|Die Mutter|Der Vater|Ein Freund|Die Schwester|Das Brot|Das Wasser|Die Milch|Der Apfel|Die Schule|Das Haus|Die Straße|Der Markt|Rot|Blau|Grün|Weiß|Eins|Zwei|Drei|Vier|Wie geht es dir?|Mir geht es gut|Ich heiße Alex|Wo ist die Schule?",
);
language(
  "Chinese",
  "cn",
  "zh-CN",
  "#e34e42",
  "你好|晚上好|再见|早上好|谢谢|请|是|不|妈妈|爸爸|男性朋友|姐姐|面包|水|牛奶|苹果|学校|房子|街道|市场|红色|蓝色|绿色|白色|一|二|三|四|你好吗？|我很好|我叫亚历克斯|学校在哪里？",
  "Nǐ hǎo|Wǎnshang hǎo|Zàijiàn|Zǎoshang hǎo|Xièxie|Qǐng|Shì|Bù|Māma|Bàba|Nánxìng péngyou|Jiějie (older)|Miànbāo|Shuǐ|Niúnǎi|Píngguǒ|Xuéxiào|Fángzi|Jiēdào|Shìchǎng|Hóngsè|Lánsè|Lǜsè|Báisè|Yī|Èr|Sān|Sì|Nǐ hǎo ma?|Wǒ hěn hǎo|Wǒ jiào Yàlìkèsī|Xuéxiào zài nǎlǐ?",
);
language(
  "Latin",
  "va",
  "la",
  "#a27645",
  "Salve|Bonum vesperum|Vale|Bonum mane|Gratias tibi ago|Quaeso|Ita|Minime|Mater|Pater|Amicus|Soror|Panis|Aqua|Lac|Malum|Schola|Domus|Via|Forum|Ruber|Caeruleus|Viridis|Albus|Unus|Duo|Tres|Quattuor|Quid agis?|Bene valeo|Mihi nomen est Alex|Ubi est schola?",
);
function science(name, icon, color, rows) {
  courses[name] = {
    icon,
    color,
    group: "Sciences",
    topics: rows.map(
      ([
        title,
        notes,
        input,
        min,
        max,
        unit,
        calc,
        output,
        check,
        options,
      ]) => ({
        title,
        notes,
        lab: { input, min, max, unit, calc, output },
        check,
        options,
      }),
    ),
  };
}
science("Physics", "atom", "#8954db", [
  [
    "Motion & speed",
    "At constant speed, distance equals speed × time. Follow a cart for 5 seconds.",
    "Speed",
    1,
    20,
    "m/s",
    (x) => 5 * x,
    "Distance (m)",
    "What is the slope of distance against time?",
    ["Speed", "Mass", "Time"],
  ],
  [
    "Pendulum",
    "For a small swing the period is 2π√(length / gravity). Gravity is 9.81 m/s².",
    "Length",
    10,
    200,
    "cm",
    (x) => 2 * Math.PI * Math.sqrt(x / 981),
    "Period (s)",
    "What doubles the period?",
    ["4× length", "2× length", "Half the length"],
  ],
  [
    "Ohm’s law",
    "Current = voltage / resistance. Keep a resistor at 10 Ω and vary the supply.",
    "Voltage",
    1,
    24,
    "V",
    (x) => x / 10,
    "Current (A)",
    "At fixed voltage, doubling resistance does what to current?",
    ["Halves it", "Doubles it", "No change"],
  ],
  [
    "Spring extension",
    "Within the elastic limit, force = stiffness × extension. Use stiffness 100 N/m.",
    "Force",
    1,
    15,
    "N",
    (x) => x,
    "Extension (cm)",
    "What is the unit of stiffness?",
    ["N/m", "N·m", "kg"],
  ],
  [
    "Wave motion",
    "Wave speed equals frequency × wavelength. Keep wavelength at 2 m.",
    "Frequency",
    1,
    40,
    "Hz",
    (x) => 2 * x,
    "Speed (m/s)",
    "At constant speed, doubling frequency does what to wavelength?",
    ["Halves it", "Doubles it", "No change"],
  ],
  [
    "Newton’s second law",
    "Net force equals mass × acceleration. Use a constant net force of 24 N.",
    "Mass",
    1,
    12,
    "kg",
    (x) => 24 / x,
    "Acceleration (m/s²)",
    "Which produces acceleration?",
    ["Net force", "Constant velocity", "Mass alone"],
  ],
  [
    "Light refraction",
    "A ray passes from air into glass. Snell’s law gives sin(r) = sin(i) / 1.5. Angles are from the normal.",
    "Incident angle",
    0,
    85,
    "°",
    (x) => (Math.asin(Math.sin((x * Math.PI) / 180) / 1.5) * 180) / Math.PI,
    "Refracted angle (°)",
    "How does an oblique ray bend here?",
    ["Toward the normal", "Away from the normal", "It never bends"],
  ],
  [
    "Pressure",
    "Pressure is force per area. Spread a force of 120 N over different areas.",
    "Area",
    1,
    20,
    "m²",
    (x) => 120 / x,
    "Pressure (Pa)",
    "Which area gives the most pressure?",
    ["1 m²", "5 m²", "20 m²"],
  ],
]);
science("Chemistry", "flask-conical", "#109e91", [
  [
    "Dilution",
    "Solute amount stays constant. Start with 100 mL of a 1 M solution. C₁V₁ = C₂V₂.",
    "Final volume",
    100,
    500,
    "mL",
    (x) => 100 / x,
    "Concentration (M)",
    "What stays fixed during dilution?",
    ["Solute moles", "Volume", "Molarity"],
  ],
  [
    "Acidity & pH",
    "In an ideal dilute solution, pH = −log₁₀[H⁺]. Vary the concentration in mmol/L.",
    "Hydrogen ions",
    1,
    20,
    "mmol/L",
    (x) => -Math.log10(x / 1000),
    "pH",
    "Ten times more H⁺ changes pH by how much?",
    ["−1", "+1", "+10"],
  ],
  [
    "Boyle’s law",
    "At constant temperature a fixed amount of ideal gas has constant PV. Start at 100 kPa and 2 L.",
    "Volume",
    1,
    10,
    "L",
    (x) => 200 / x,
    "Pressure (kPa)",
    "What stays constant here?",
    ["PV", "P/V", "P + V"],
  ],
  [
    "Heating water",
    "Heat = mass × specific heat × temperature rise. Model 100 g of liquid water with specific heat 4.18 J/(g·°C).",
    "Temperature rise",
    1,
    50,
    "°C",
    (x) => 418 * x,
    "Heat (J)",
    "Which property is 4.18 in this model?",
    ["Specific heat", "Density", "Boiling point"],
  ],
  [
    "Moles & mass",
    "Each mole of carbon dioxide has a mass of approximately 44 g. Multiply amount by molar mass.",
    "Amount",
    1,
    10,
    "mol",
    (x) => 44 * x,
    "Mass (g)",
    "How much does half a mole weigh?",
    ["22 g", "44 g", "88 g"],
  ],
  [
    "Solubility",
    "A model salt dissolves up to 36 g per 100 g water at fixed temperature. Excess remains solid.",
    "Salt added",
    1,
    70,
    "g",
    (x) => Math.max(0, x - 36),
    "Undissolved (g)",
    "A solution at its solubility limit is called what?",
    ["Saturated", "Dilute only", "A gas"],
  ],
  [
    "Reaction rate",
    "Average consumption rate is the amount consumed divided by elapsed time. Observe a loss of 60 mmol.",
    "Elapsed time",
    1,
    30,
    "s",
    (x) => 60 / x,
    "Average rate (mmol/s)",
    "What indicates faster consumption of the same amount?",
    ["Less time", "More time", "Larger container alone"],
  ],
  [
    "Gas temperature",
    "At constant pressure, ideal gas volume is proportional to absolute temperature. Start at 3 L and 300 K.",
    "Temperature",
    200,
    600,
    "K",
    (x) => x / 100,
    "Volume (L)",
    "Which temperature scale fits this law?",
    ["Kelvin", "Celsius", "Fahrenheit"],
  ],
]);
science("Biology", "dna", "#49a34b", [
  [
    "Heart & circulation",
    "The left ventricle pumps blood through the aorta to the body. Model cardiac output as heart rate × 70 mL per beat.",
    "Heart rate",
    50,
    150,
    "bpm",
    (x) => x * 0.07,
    "Output (L/min)",
    "Which chamber pumps blood to the body?",
    ["Left ventricle", "Right atrium", "Right ventricle"],
  ],
  [
    "Lungs & breathing",
    "Air travels through the trachea and bronchi to the alveoli, where gases diffuse. Model 0.5 L per breath.",
    "Breaths per minute",
    8,
    30,
    "",
    (x) => 0.5 * x,
    "Ventilation (L/min)",
    "Where does gas exchange occur?",
    ["Alveoli", "Ribs", "Trachea"],
  ],
  [
    "Bones & muscles",
    "Tendons connect muscle to bone. The biceps flexes the elbow. Model a perpendicular pull with a 0.04 m lever arm.",
    "Muscle force",
    10,
    200,
    "N",
    (x) => 0.04 * x,
    "Torque (N·m)",
    "What connects muscle to bone?",
    ["Tendon", "Ligament", "Cartilage"],
  ],
  [
    "Eye & focus",
    "The cornea and lens focus light on the retina. Model a thin lens with power equal to reciprocal focal length in metres.",
    "Focal length",
    15,
    30,
    "mm",
    (x) => 1000 / x,
    "Power (dioptres)",
    "Where are photoreceptors?",
    ["Retina", "Iris", "Cornea"],
  ],
  [
    "Nerve signals",
    "Axons carry impulses. Signal travel time equals distance divided by speed. Model a 1 m axon without synaptic delays.",
    "Signal speed",
    5,
    100,
    "m/s",
    (x) => 1000 / x,
    "Travel time (ms)",
    "Which structure carries impulses away from the cell body?",
    ["Axon", "Nucleus", "Myelin alone"],
  ],
  [
    "Kidney filtration",
    "Nephrons filter plasma and reabsorb water. Model 100 mL of filtrate each minute and vary the fraction reabsorbed.",
    "Reabsorbed",
    95,
    100,
    "%",
    (x) => 100 - x,
    "Remaining (mL/min)",
    "What is the functional unit of a kidney?",
    ["Nephron", "Neuron", "Alveolus"],
  ],
  [
    "Digestion",
    "Villi increase the surface area of the small intestine. Model equal patches absorbing 2 mg each per minute.",
    "Active patches",
    1,
    20,
    "",
    (x) => 2 * x,
    "Absorbed (mg/min)",
    "Which structures increase absorption area?",
    ["Villi", "Tendons", "Bronchi"],
  ],
  [
    "Blood components",
    "Red cells transport oxygen using hemoglobin. Hematocrit is the percentage of blood volume occupied by red cells. Model 1 L of blood.",
    "Hematocrit",
    30,
    55,
    "%",
    (x) => 10 * x,
    "Red cell volume (mL)",
    "What carries oxygen in red cells?",
    ["Hemoglobin", "Insulin", "Bile"],
  ],
]);

function math(name, icon, color, rows) {
  courses[name] = {
    icon,
    color,
    group: "Mathematics",
    topics: rows.map(([title, notes, prompt, calc]) => ({
      title,
      notes,
      prompt,
      calc,
    })),
  };
}
math("Pure Mathematics", "square-radical", "#eb7b34", [
  [
    "Differentiation",
    "The derivative gives instantaneous slope. For xⁿ the derivative is nxⁿ⁻¹. For example, the derivative of x³ at 2 is 3 × 2² = 12.",
    "Find the derivative of x³ at x = #.",
    (x) => 3 * x * x,
  ],
  [
    "Definite integrals",
    "Integrate x² to obtain x³/3. Subtract the value at the lower bound from the value at the upper bound. From 0 to 3 the integral is 9.",
    "Integrate x² from 0 to #.",
    (x) => x ** 3 / 3,
  ],
  [
    "Matrices",
    "The determinant of a two by two matrix is ad − bc, multiplying the main diagonal and subtracting the other product. A zero determinant means no inverse.",
    "Find det [[#, 2], [3, 5]].",
    (x) => 5 * x - 6,
  ],
  [
    "Logarithms",
    "A logarithm asks which exponent produces a value. log₂(8) = 3 because 2³ = 8. Products become sums of logarithms.",
    "Evaluate log₂(2^# × 8).",
    (x) => x + 3,
  ],
  [
    "Complex numbers",
    "The imaginary unit satisfies i² = −1. Multiply by distributing terms. For example (2 + i)(1 + i) = 1 + 3i.",
    "Find the real part of (# + 3i)(2 + i).",
    (x) => 2 * x - 3,
  ],
  [
    "Sequences",
    "A geometric sequence has nth term arⁿ⁻¹. For first term 3 and ratio 2, the fourth term is 3 × 8 = 24.",
    "Find term # of 3, 6, 12, 24, …",
    (x) => 3 * 2 ** (x - 1),
  ],
  [
    "Vectors",
    "Dot products multiply matching components and sum them. Perpendicular vectors have zero dot product.",
    "Find the dot product of (#, 2) and (3, −4).",
    (x) => 3 * x - 8,
  ],
  [
    "Differential equations",
    "For dy/dx = ky the solution is y = C eᵏˣ. At x = 0 the initial value is C. Use the equation directly to find a slope.",
    "If dy/dx = 4y and y(0) = #, find the slope at 0.",
    (x) => 4 * x,
  ],
]);
math("Business Mathematics", "chart-no-axes-combined", "#397ec4", [
  [
    "Compound interest",
    "Each period earns interest on the balance. Future value = P(1 + r)ⁿ. At 10% for two years, 100 grows to 121.",
    "Find the future value of 1,000 after 2 years at #% compounded annually.",
    (x) => 1000 * (1 + x / 100) ** 2,
  ],
  [
    "Break-even analysis",
    "Contribution per unit = price − variable cost. Divide fixed cost by contribution to find break-even units.",
    "Fixed costs are #00. Price is 25 and unit cost is 15. How many units break even?",
    (x) => x * 10,
  ],
  [
    "Present value",
    "Discount a future payment using PV = FV / (1 + r)ⁿ. At 10%, 110 due next year is worth 100 now.",
    "Find today’s value of 2,000 due in one year at #%.",
    (x) => 2000 / (1 + x / 100),
  ],
  [
    "Depreciation",
    "Straight-line depreciation spreads cost less residual value evenly over useful life.",
    "An asset costs 12,000 with residual value 2,000. Find annual depreciation over # years.",
    (x) => 10000 / x,
  ],
  [
    "Profit margins",
    "Gross margin = gross profit / sales × 100%. Markup instead divides by cost.",
    "Sales are 1,000 and cost is #00. Find gross margin as a percentage.",
    (x) => 100 - x * 10,
  ],
  [
    "Annuities",
    "An ordinary annuity pays at each period end. Future value = payment × ((1 + r)ⁿ − 1) / r.",
    "Deposit 100 at each year end for # years at 5%. Find the final balance.",
    (x) => (100 * (1.05 ** x - 1)) / 0.05,
  ],
  [
    "Marginal cost",
    "Differentiate total cost with respect to quantity. For C(q) = q² + 5q + 20, marginal cost is 2q + 5.",
    "Find marginal cost at # units for C(q) = 3q² + 4q + 50.",
    (x) => 6 * x + 4,
  ],
  [
    "Expected returns",
    "Multiply each return by its probability and sum. Equal probabilities give the arithmetic mean.",
    "Two equally likely returns are #% and 12%. Find the expected percentage.",
    (x) => (x + 12) / 2,
  ],
]);
math("Statistics", "chart-column", "#ce6098", [
  [
    "Probability",
    "For independent events multiply probabilities to find their joint probability.",
    "Independent events have probabilities 0.# and 0.5. Find the probability of both.",
    (x) => x / 20,
  ],
  [
    "Combinations",
    "For an unordered pair chosen from n items, there are n(n − 1)/2 arrangements.",
    "How many distinct pairs can you choose from # people?",
    (x) => (x * (x - 1)) / 2,
  ],
  [
    "Variance",
    "Population variance is the mean of squared deviations from the population mean. For 1, 3 the mean is 2 and variance is 1.",
    "Find population variance for 0 and #.",
    (x) => (x * x) / 4,
  ],
  [
    "Standard scores",
    "The z-score measures distance from the mean in standard deviations. Subtract the mean and divide by standard deviation.",
    "Mean is 5 and standard deviation is 2. Find the z-score for #.",
    (x) => (x - 5) / 2,
  ],
  [
    "Linear regression",
    "Use the fitted line ŷ = a + bx. The slope b is the predicted change per unit increase in x.",
    "For ŷ = 7 + 2x, predict y at x = #.",
    (x) => 7 + 2 * x,
  ],
  [
    "Binomial trials",
    "The expected number of successes in n independent trials with common probability p is np.",
    "For 30 independent trials with p = 0.#, find expected successes.",
    (x) => 3 * x,
  ],
]);
export const names = [
  "French",
  "Physics",
  "Pure Mathematics",
  "Spanish",
  "Chemistry",
  "Biology",
  "Italian",
  "German",
  "Chinese",
  "Latin",
  "Business Mathematics",
  "Statistics",
];
export const round = (n) => String(Number(n.toFixed(3)));
export function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function questions(name, index) {
  const t = courses[name].topics[index];
  if (t.cards)
    return shuffle(t.cards).map(({ word, en }, i) => {
      const reverse = i === 1;
      const ans = reverse ? en : word;
      const options = shuffle([
        ...new Set(
          t.cards
            .filter((c) => c.word !== word)
            .map((c) => (reverse ? c.en : c.word))
            .concat(ans),
        ),
      ]);
      return {
        q: reverse
          ? "What does “" + word + "” mean?"
          : "Say “" + en + "” in " + name,
        ans,
        options: i === 3 && name !== "Chinese" ? null : options,
        audio: reverse ? word : null,
      };
    });
  const numbers = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  if (t.lab) {
    const l = t.lab;
    return [
      { q: t.check, options: shuffle(t.options), ans: t.options[0] },
      ...numbers.slice(0, 2).map((n) => {
        const x = Math.round(l.min + ((l.max - l.min) * n) / 10);
        return {
          q:
            l.input +
            " = " +
            x +
            " " +
            l.unit +
            ". Find " +
            l.output.toLowerCase() +
            ".",
          ans: round(l.calc(x)),
          numeric: true,
        };
      }),
    ];
  }
  return numbers.map((x) => ({
    q: t.prompt.replace("#", x),
    ans: round(t.calc(x)),
    numeric: true,
  }));
}
export const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f’'?.!？,]/g, "")
    .trim()
    .replace(/\s+/g, " ");
