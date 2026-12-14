export const designs = {
  "7I": "1jbicj1qkLFEV_ZXwO8Kmlw7KzGhZD2ri",
  "8I": "1RpqZRmeMywbc1Tya0_x-tNJBs75Gy0-v",
  "9I": "18QAC1qZzTWQv4vso-y1c5qaY9YxeSaUp",
  "10B": "146apd-v5RRjkag1oqn214pPStKsSIanK",
  "10C": "1R293rOfFoxio7GqwY-mVAolmLDnnHnQ2",
  "10G": "18-lTCJ258Gno5vyBKnwXV7gd00CxPZtW",
  "10P": "1vBYR4lx-zLtdjAe3n9FCJv7D0wiLhAGc",
  "11B": "1JqMHCxYA2nCucmO7YEDKawQ7xr_ub1Cc",
  "11C": "1Xp7ws5c4_FEE84KdHw9YFEuaz1S_8xaz",
  "11G": "1vWVsPhCo-L0RIDc8IQek9f8TNXqc8XgU",
  "11P": "1RVLrkaBcX1ZgbSjJ3d21CaCW1A84ZDSQ",
  "12B": "1YNHD3E0kZ55o_B2HBtcWQPKttHBA6-W1",
  "12C": "1GcLr251w5DqDlHQXTtdFy3HPdS6jWf1q",
  "12G": "1sZigVO4-SD6cxio9wXcbAkPuL5u14GG0",
  "12P": "19s1ooB6CzN5RB9hAz85T0HemYdCx3sf9",
};
export const university = {
  A: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
  N: "https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/",
  S: "https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/",
};
export const experiments = [];
function computation(id, ref, title, x, y, method, min, max, initial, run) {
  experiments.push({
    id,
    refs: [ref],
    subject: "Computation",
    title,
    x,
    y,
    method,
    min,
    max,
    initial,
    run,
    model: method,
  });
}
const size = "Array length";
computation(
  "binary",
  "A",
  "Binary search",
  size,
  "Comparisons",
  "Search the sorted integers 0 through n − 1 for n. Halve the remaining interval after each comparison. Double n repeatedly and compare the cost with linear search.",
  1,
  1000000,
  64,
  (n) => {
    let lo = 0,
      hi = n - 1,
      count = 0;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      count++;
      if (mid < n) lo = mid + 1;
      else hi = mid - 1;
    }
    return count;
  },
);
computation(
  "linear",
  "A",
  "Linear search",
  size,
  "Comparisons",
  "Scan the sorted integers 0 through n − 1 for n. Try lengths 16, 32, 64 and 128. What fraction of the array must be searched?",
  1,
  1000000,
  64,
  (n) => {
    let count = 0;
    for (let i = 0; i < n; i++) {
      count++;
      if (i === n) break;
    }
    return count;
  },
);
computation(
  "insertion",
  "A",
  "Insertion sort",
  size,
  "Key comparisons",
  "Insert each key into the sorted prefix of a descending array. Double its length. Test whether the cost grows like n² by comparing count divided by n².",
  2,
  4000,
  100,
  (n) => {
    const a = Array.from({ length: n }, (_, i) => n - i);
    let c = 0;
    for (let i = 1; i < n; i++) {
      let j = i,
        v = a[i];
      while (j > 0) {
        c++;
        if (a[j - 1] <= v) break;
        a[j] = a[j - 1];
        j--;
      }
      a[j] = v;
    }
    return c;
  },
);
computation(
  "merge",
  "A",
  "Merge sort",
  size,
  "Key comparisons",
  "Recursively split a descending list and merge sorted halves. Use powers of two. Compare against insertion sort on the same input.",
  2,
  32768,
  128,
  (n) => {
    let count = 0;
    function sort(a) {
      if (a.length < 2) return a;
      const m = a.length >> 1,
        l = sort(a.slice(0, m)),
        r = sort(a.slice(m)),
        out = [];
      let i = 0,
        j = 0;
      while (i < l.length && j < r.length) {
        count++;
        out.push(l[i] < r[j] ? l[i++] : r[j++]);
      }
      return out.concat(l.slice(i), r.slice(j));
    }
    sort(Array.from({ length: n }, (_, i) => n - i));
    return count;
  },
);
computation(
  "pi",
  "S",
  "Monte Carlo estimate of π",
  "Random points",
  "Estimated π",
  "Sample uniform points in a unit square. Multiply the fraction inside a quarter circle of radius one by four. Repeat each size five times and compare the spread.",
  10,
  1000000,
  1000,
  (n) => {
    let hits = 0;
    for (let i = 0; i < n; i++)
      if (Math.random() ** 2 + Math.random() ** 2 <= 1) hits++;
    return (4 * hits) / n;
  },
);
computation(
  "walk",
  "S",
  "Random walk",
  "Steps per walk",
  "RMS displacement",
  "Start 200 walkers at zero. Each step moves left or right with equal probability. Compare root mean square distance with √n across repeats.",
  1,
  10000,
  100,
  (n) => {
    let s = 0;
    for (let i = 0; i < 200; i++) {
      let d = 0;
      for (let j = 0; j < n; j++) d += Math.random() < 0.5 ? -1 : 1;
      s += d * d;
    }
    return Math.sqrt(s / 200);
  },
);
computation(
  "trap",
  "N",
  "Numerical integration",
  "Subintervals",
  "Absolute error",
  "Approximate the integral of x² from 0 to 1 by trapezoids of equal width. Compare with 1/3. Does doubling n reduce the error by a factor of four?",
  1,
  100000,
  10,
  (n) => {
    let s = 0.5;
    for (let i = 1; i < n; i++) s += (i / n) ** 2;
    return Math.abs(s / n - 1 / 3);
  },
);
computation(
  "euler",
  "N",
  "Euler integration",
  "Time steps",
  "Absolute error",
  "For y′ = y, y(0) = 1, step to t = 1 with y ← y + y/n. Compare against e. How does the error change as the step size falls?",
  1,
  100000,
  20,
  (n) => {
    let y = 1;
    for (let i = 0; i < n; i++) y += y / n;
    return Math.abs(y - Math.E);
  },
);
computation(
  "newton",
  "N",
  "Newton iteration",
  "Iterations",
  "Absolute error",
  "Start at x = 10 and solve x² = 2 by replacing x with (x + 2/x)/2. Compare with √2. Locate the floating-point precision limit.",
  1,
  16,
  3,
  (n) => {
    let x = 10;
    for (let i = 0; i < n; i++) x = (x + 2 / x) / 2;
    return Math.abs(x - Math.SQRT2);
  },
);
computation(
  "roundoff",
  "N",
  "Floating-point cancellation",
  "Exponent k",
  "Absolute error",
  "Approximate the slope of sin(x) at x = 1 by forward differences with h = 10⁻ᵏ. Compare with cos(1). Explain why the smallest h may give a poor answer.",
  1,
  18,
  4,
  (k) => {
    const h = 10 ** -k;
    return Math.abs((Math.sin(1 + h) - Math.sin(1)) / h - Math.cos(1));
  },
);
computation(
  "jacobi",
  "N",
  "Jacobi linear solver",
  "Iterations",
  "Maximum residual",
  "Solve 4x + y = 9 and x + 3y = 8 from (0, 0). Update both unknowns from the previous pair. Track the largest absolute equation mismatch.",
  1,
  32,
  2,
  (n) => {
    let x = 0,
      y = 0;
    for (let i = 0; i < n; i++) [x, y] = [(9 - y) / 4, (8 - x) / 3];
    return Math.max(Math.abs(4 * x + y - 9), Math.abs(x + 3 * y - 8));
  },
);
computation(
  "bisection",
  "N",
  "Bisection search",
  "Iterations",
  "Absolute error",
  "Bracket √2 between 1 and 2. Keep the half containing the root. Compare the midpoint with √2 after each iteration and contrast with Newton iteration.",
  1,
  52,
  6,
  (n) => {
    let a = 1,
      b = 2;
    for (let i = 0; i < n; i++) {
      let m = (a + b) / 2;
      if (m * m > 2) b = m;
      else a = m;
    }
    return Math.abs((a + b) / 2 - Math.SQRT2);
  },
);

function field(subject, lines) {
  for (const line of lines.trim().split("\n")) {
    const [id, links, title, x, y, method] = line.trim().split("|");
    const pages = links.split(" ");
    experiments.push({
      id,
      subject,
      refs: pages.map((p) => p.split(":")[0]),
      pages,
      title,
      x,
      y,
      method,
      category: x.includes("code"),
    });
  }
}
field(
  "Biology",
  `
cells|8I:21 10B:20 10G:17|Plant and animal cells|Slide code|Cells with a visible wall (%)|Use labelled prepared slides at the same magnification. Code plant as 1 and animal as 2. Count visible walls in ten complete cells per field. Repeat across fields. Note other structures.
scale|8I:22 10B:20|Microscope magnification|Total magnification (×)|Field diameter (mm)|View a transparent millimetre grid. Multiply the eyepiece and objective powers. Count divisions spanning the centre at each power. Compare the products of diameter and power.
cellsize|10B:20|Estimating cell size|Cells across field|Estimated width (µm)|Use calibrated micrographs from the same sample. Divide the field width in micrometres by the number of cells spanning it. Note the orientation and partial cells.
osmosis|8I:23|Osmosis in potato tissue|Salt concentration (%)|Mass change (%)|Compare equal potato strips supplied by a teacher in water and different food-grade salt solutions. Keep immersion time and temperature fixed. Blot consistently. Enter 100 × (final − initial mass) / initial mass. Locate zero change.
diffusion|8I:23 11C:19|Diffusion in still water|Elapsed time (s)|Colour front radius (mm)|Place one drop of food colour at the centre of shallow still water over a grid. Without stirring, measure the spread at equal times. Repeat at the same depth and temperature.
leaf|9I:21 10B:26|Leaf structure and light|Leaf code|Area (cm²)|Compare sun and shade leaves of the same plant using outlines on a centimetre grid. Define codes for exposure. Count whole and partial squares and note vein pattern.
starch|9I:22 10B:26|Light and photosynthesis|Hours in light|Starch-positive area (%)|Use teacher-provided images of tested leaves with masked and exposed regions. Score the fraction of dark grid squares in each region. Compare matched leaves after different exposure times.
chlorophyll|9I:22|Chlorophyll and starch|Green area (%)|Starch-positive area (%)|Align photographs of variegated leaves before and after a teacher demonstration. Compare green and positive grid counts for equal-sized regions under the same light.
co2plant|9I:22|Carbon dioxide and photosynthesis|CO₂ level (ppm)|Starch-positive area (%)|Read matched plant chamber records supplied by your teacher. Score equal areas of test images. Hold temperature, illumination and exposure time constant.
teeth|9I:23|Dentition and feeding|Skull code|Grinding teeth count|Compare labelled model skulls or diagrams. Count premolars and molars on one jaw for each code. Record cusp shape, incisor position and diet in the notes.
pollination|9I:25 11B:26|Flower visitors|Observation time (min)|Visits|Observe one patch of flowers from a distance. Count landings at regular elapsed times. Repeat at another time of day with the same patch and note weather conditions.
seedwind|9I:26|Seed dispersal by wind|Paper wing length (cm)|Landing distance (cm)|Model seeds with folded paper. Release from the same low height in a gentle fixed air current. Keep mass similar and measure horizontal drift over repeated releases.
foodweb|9I:28|Food webs and interdependence|Species removed from model|Remaining feeding links|Draw a local food web from observation records. Remove one species card at a time and count surviving links. Repeat in a different order. Do not remove living organisms.
survey|10B:17|Specimen survey methods|Survey area (m²)|Distinct visible types|Photograph expanding plots without collecting organisms. Count distinguishable plant types using the same identification guide and time per unit area. Record ambiguous sightings.
food|10B:23 10G:19|Food tests and nutrients|Food sample code|Positive tests|Use your teacher’s colour records for starch, reducing sugar, protein, fat and vitamin C. Compare each with its positive and negative reference. Count positives and name the observed changes.
enzyme|10B:23|Enzyme activity|Temperature (°C)|Time to endpoint (s)|Compare a teacher-supplied time series for the same enzyme and substrate. Record when the indicator reaches a common colour threshold. Keep pH and starting amounts fixed.
xylem|10B:28 10G:21|Water transport in stems|Time (min)|Dye height (mm)|Observe teacher-prepared celery stalks in food-coloured water. Measure colour rise from a marked waterline. Keep stalk size and room conditions similar. Identify the coloured tissue.
transpiration|10B:28 10G:21|Transpiration and leaf area|Leaf area (cm²)|Water loss (g/h)|Compare teacher-prepared leafy shoots with covered water reservoirs. Use a reservoir without a shoot as a control. Subtract control mass loss and divide by elapsed hours. Keep airflow constant.
vascular|10B:28|Vascular bundles|Stem type code|Bundle count|Use prepared transverse sections of monocot and dicot stems at matched scale. Count bundles, then note whether their distribution is scattered or ring-like.
girdle|10B:30 10G:21|Evidence for sugar transport|Days after observation began|Stem diameter difference (mm)|Read dated images from a supplied girdling case study. Compare diameters above and below the same mark using a scale. Include an intact comparison stem. Do not damage plants.
respiration|10B:31 10G:23|Respiration data|Time (min)|Cumulative gas volume (mL)|Use recorded class data for aerobic and anaerobic respiration. Plot one series per run, describe the control in notes and compare slopes over the same interval.
beaks|10B:35|Feeding adaptations|Tool code|Items transferred|Compare a spoon and blunt tongs as model beaks. Transfer identical paper pellets between cups for equal intervals. Repeat in alternating order to reduce practice effects.
circulation|10B:37 11G:12|Circulation through the heart|Beat rate (per min)|Flow (mL/min)|Use a labelled pump model with water. Count cycles in a minute and collect the output in a measuring jug. Keep stroke volume fixed. Trace the direction through valves.
breathing|10B:41 11G:15|Model lung ventilation|Diaphragm travel (cm)|Balloon width (cm)|Use a teacher-assembled lung model. Move the flexible base down in measured steps. Record inflation at eye level and explain the pressure change. Keep connections sealed.
rq|10B:40|Respiratory quotient|Oxygen uptake (mL)|CO₂ released (mL)|Use paired gas-exchange readings over the same time interval from a supplied dataset. Divide carbon dioxide output by oxygen input for each trial and compare food types.
germination|10G:25 11B:29|Seed germination|Days observed|Germination (%)|Count visible radicles in dated photographs of matched seed trays. Divide by the original seed count and multiply by 100. Compare water availability using separate series.
`,
);
field(
  "Chemistry",
  `
particles|8I:13 10G:32 9I:13|Atom and molecule models|Molecule count|Total atoms|Use coloured counters to model identical water molecules. Vary the number of molecules. Count each colour separately, then sum and explain the fixed ratio.
phase|8I:15|Physical change in ice|Elapsed time (min)|Temperature (°C)|Follow an ice and water mixture warming at room temperature. Keep the sensor away from the container wall. Record visible ice and identify any temperature plateau.
change|8I:15|Reversible changes|Sample code|Recovered mass (g)|Compare equal masses of salt and sand in separate water samples. Observe settling and recover solids through teacher-approved separation and air drying. Note evidence for physical change.
boil|8I:16 10G:38|Boiling point and purity|Dissolved salt (g/L)|Boiling point (°C)|Read a teacher demonstration or a recorded heating curve. Compare plateau temperatures at the same atmospheric pressure. Note whether the samples are pure or mixtures.
fire|8I:17|Fire triangle evidence|Cover volume (mL)|Extinction time (s)|Analyse a recorded teacher demonstration with different covers over identical flames. Time from covering to extinction. Explain which combustion requirement changed. Use video only.
metals|9I:15 10G:35|Properties of metals and alloys|Material code|Mass (g)|Weigh equal-volume labelled solid samples. Record lustre and magnet response. Compare their mass rankings with published densities.
rust|9I:15|Conditions for rusting|Exposure time (days)|Rusted area (%)|Compare dated images of iron exposed to different moisture conditions. Count affected grid squares at each time. Use matched initial surfaces and record the comparison condition.
hardness|9I:17|Water hardness and softening|Water sample code|Soap drops|Compare equal volumes of teacher-approved water samples with the same soap and agitation. Count drops needed for a persistent lather. Compare with a softened sample. Do not drink.
bond|10G:37 10C:24|Bonding and physical properties|Substance code|Conductivity (µS/cm)|Compare conductivity meter readings for distilled water, sugar solution and salt solution. Use the same temperature and comparable concentrations. Interpret using mobile ions.
indicator|10G:40 10C:33|Acids, bases and indicators|Sample code|pH|Compare pH strips for water, diluted food vinegar and baking soda solution in separate cups. Use equal volumes and a common colour chart. Record indicator colour. Keep samples separate.
rate|10G:43 11C:21|Surface area and reaction time|Number of tablet pieces|Time until fizzing stops (s)|Compare identical effervescent tablets supplied whole or divided by a teacher in open cups of water. Keep total mass, temperature and volume equal. Use a common endpoint. Do not ingest.
`,
);

field(
  "Physics",
  `
density|7I:17|Density by displacement|Volume displaced (mL)|Mass (g)|Weigh different solid samples of one material. Read water level before and after full immersion in a measuring cylinder, avoiding trapped bubbles. Plot mass against displaced volume. Estimate density from the slope.
length|7I:17|Length and measurement error|Sheet count|Stack thickness (mm)|Measure several stacks of identical paper with a ruler. Start from a clear graduation. Divide thickness by count and compare repeatability for small and large stacks.
volume|7I:17|Calibration of a measuring cup|Indicated volume (mL)|Water mass (g)|Tare a balance with a dry cup. Add room-temperature water to each mark and weigh it. Read the meniscus at eye level. Compare grams with nominal millilitres.
circuit|7I:30 10P:48|Simple electric circuits|Switch code|Current (mA)|Use a teacher-approved low-voltage lamp trainer. Code open as 0 and closed as 1. Read its current display for both states. Record brightness. Never connect to mains.
magnet|7I:33 10G:54|Magnetic attraction|Gap (mm)|Clips lifted|Use one classroom magnet and identical paper clips. Insert measured layers of card as spacers and count clips lifted at each gap. Repeat with the same pole.
poles|7I:33|Magnetic poles|Pole pair code|Separation (mm)|Set two bar magnets on a guided tray. Code like poles as 1 and unlike as 2. Start at the same gap, release one magnet and measure the final gap. Record attraction or repulsion.
conversion|8I:28 10P:30|Energy conversion on a ramp|Start height (cm)|Roll distance (cm)|Release the same toy car from rest on a low ramp at several heights. Measure distance from ramp end to rest on one surface. Note energy losses.
solid|8I:31|Pressure on solids|Contact area (cm²)|Indentation (mm)|Rest different faces of a rectangular block on level modelling clay. Keep weight and time fixed. Measure indentation after each trial on a fresh patch.
waterpressure|8I:31 10P:17|Liquid pressure and depth|Depth (cm)|Gauge pressure (Pa)|Zero a classroom water pressure probe at the surface. Lower it in measured steps. Keep the liquid and orientation fixed. Compare the slope with ρg after converting depth to metres.
mirror|9I:31|Curved mirror images|Object distance (cm)|Image distance (cm)|Use a lit classroom target, concave mirror and screen. Move the screen to a sharp real image at several object positions beyond focus. Measure from the pole. Note orientation. Avoid sunlight.
convex|9I:31|Convex mirror field of view|Mirror distance (cm)|Grid columns visible|Use a small convex mirror facing a numbered wall grid. Move the observer along the centre line. Count visible columns and repeat with a flat mirror of equal size.
slinky|9I:33 10P:37 10G:52|Wave speed on a spring|Distance travelled (m)|Transit time (s)|Track the same pulse across marks on a loosely stretched classroom spring with video. Use the frame rate to convert frames to seconds. Repeat for transverse and longitudinal pulses.
pascal|10P:18|Hydraulic force transmission|Input force (N)|Output force (N)|Read two force gauges on a teacher-approved hydraulic model with piston areas in a 1 to 3 ratio. Use slow motion at constant height. Compare with the ideal area ratio.
atmosphere|10P:19|Atmospheric pressure|Elevation (m)|Barometer pressure (hPa)|Compare calibrated barometer readings from local stations taken at the same time. Use station pressure rather than sea-level corrections. Note weather differences.
spring|10P:20|Hooke’s law|Force (N)|Extension (cm)|Measure unloaded length of a supported school spring. Add small approved loads within its elastic limit. Subtract starting length and repeat on unloading. Identify any non-linear region.
stress|10P:21|Stress and strain|Strain (%)|Stress (MPa)|Use supplied tensile test readings in the elastic region. Calculate strain from extension divided by original length. Divide load by original cross-section in mm². Estimate modulus using fractional strain.
temperature|10P:23|Thermometer calibration|Reference temperature (°C)|Sensor temperature (°C)|Compare two thermometers in teacher-supplied water baths at safe temperatures. Keep immersion depth the same. Wait for stable readings and record the difference.
expansion|10P:25|Thermal expansion|Temperature change (°C)|Length change (mm)|Use readings from a teacher expansion apparatus for a metre-long rod. Compare length changes from the same starting temperature. Record the material and instrument resolution.
anomaly|10P:25|Anomalous expansion of water|Temperature (°C)|Water density (kg/m³)|Read a teacher-provided table of liquid water mass and volume near 4 °C. Calculate density and identify a turning point. Compare with ordinary expansion.
moments|10P:27 10G:47|Principle of moments|Load distance (cm)|Balance distance (cm)|Balance a ruler on its centre of gravity. Place a 1 N load at measured distances. Move a 2 N counterweight on the other side until level. Compare clockwise and anticlockwise moments.
balance|10P:27|Centre of gravity|Suspension point code|Intersection error (mm)|Suspend an irregular card from different prepared holes. Mark vertical lines with a plumb line. Measure their perpendicular distance from the estimated centre. Repeat with another shape.
stability|10P:28|Stability and base width|Base width (cm)|Tipping angle (°)|Place a light block on a tilting board. Change the support width while maintaining centre height. Read the angle at first tipping. Discard and note runs where it slides.
pulley|10P:32|Pulleys and efficiency|Supporting strands|Effort (N)|Compare teacher-assembled pulley systems lifting the same small 4 N load. Read the spring balance at steady motion. Measure distances and compare input and output work.
power|10P:30|Mechanical power|Lift time (s)|Power (W)|Time a model hoist raising a fixed load through a measured height. Divide work in joules by elapsed seconds. Repeat at several speeds.
standing|10P:37|Standing waves|Harmonic number|Frequency (Hz)|Inspect a classroom vibrating string demonstration. Count loops and record the corresponding driving frequency. Keep length and tension fixed.
ripple|10P:37 10G:52|Ripple tank patterns|Frequency (Hz)|Wavelength (cm)|Use a scaled ripple tank video at constant depth. Measure five crest intervals and divide by five. Note reflected, interfering and diffracted fronts near obstacles.
echo|10G:52|Echo timing|Distance to wall (m)|Return time (ms)|Read a sound recording with isolated echoes from measured wall distances. Measure the gap between first pulse and echo. Use twice the wall distance to estimate speed.
decay|10P:40 12C:24|Random decay model|Round number|Counters remaining|Start with 100 coins. Toss the remaining coins each round, remove heads and count survivors. Repeat from scratch and compare with the expected half-life. No radioactive material is involved.
charge|10P:45 12G:43|Electrostatic charging|Rubbing strokes|Paper pieces attracted|Use a dry plastic ruler and cloth at a fixed distance from identical paper pieces. Count lifted pieces after a set number of strokes. Reset charge between runs.
electroscope|10P:46 12G:43|Electroscope response|Rod distance (cm)|Leaf angle (°)|Move a charged plastic rod toward a classroom electroscope without touching the cap. Use a protractor behind the leaves. Compare with an uncharged rod.
ohm|10P:48 12G:45|Ohm’s law|Potential difference (V)|Current (mA)|Use a current-limited school trainer with a 100 Ω fixed resistor. Read its voltmeter and ammeter for several settings. Hold temperature constant and estimate resistance using amperes.
wire|10P:49 12G:45|Resistivity and wire length|Length (m)|Resistance (Ω)|On an unpowered resistance board, measure sections of the same uniform wire with an ohmmeter. Subtract lead resistance. Multiply the slope by cross-sectional area in m².
network|10P:48 12G:45|Resistor networks|Identical resistors|Equivalent resistance (Ω)|Compare unpowered 100 Ω resistor networks on a training board with a meter. Record parallel combinations. Use notes to compare the corresponding series values.
bridge|10P:49|Balanced Wheatstone bridge|Balance length (cm)|Unknown resistance (Ω)|Read a teacher-operated metre bridge at zero detector current. With a 10 Ω reference on the right, use the left length divided by the remaining length to infer the left resistance.
semiconductor|10P:52|Thermistor response|Temperature (°C)|Resistance (Ω)|Read a teacher-provided negative-temperature-coefficient sensor dataset. Compare resistance at regular temperature intervals against a metal resistor control.
climate|10P:56|Surface warming|Exposure time (min)|Temperature rise (°C)|Compare light and dark cards under the same daylight with identical temperature probes. Subtract the starting value. Keep wind and exposure similar. Discuss why this tests absorption only.
orbit|10P:59 12P:46|Planetary motion|Orbital radius (AU)|Period (years)|Use published planet data. Compare the square of orbital period with the cube of orbital radius for objects orbiting the Sun.
motion|10G:49 11P:14|Linear motion|Elapsed time (s)|Displacement (m)|Track a cart moving along a taped line using timestamped video. Mark positions at regular intervals. Compare adjacent slopes to distinguish acceleration from uniform motion.
gravity|10G:49 11P:15|Free fall|Time (s)|Distance fallen (m)|Use slow-motion footage of a soft ball released from rest beside a scale. Calculate time from frame count. Compare displacement with time squared.
induction|10G:54 12P:34|Electromagnetic induction|Magnet speed (cm/s)|Peak induced voltage (mV)|Move a classroom magnet relative to a coil connected only to a sensitive meter. Record peak readings for different speeds. Reverse direction and note polarity.
`,
);
field(
  "Chemistry",
  `
saltwater|7I:20|Separating salt and water|Starting volume (mL)|Dry salt recovered (g)|Allow equal-concentration salt water samples to evaporate in weighed dishes at room temperature. Reweigh at constant mass and subtract dish mass.
filter|7I:20|Filtration of mixtures|Sand added (g)|Dry residue (g)|Mix clean sand with salt water. Filter through weighed paper, rinse the residue with water and air dry. Compare recovered sand with initial mass. Note dissolved material in filtrate.
chromatography|7I:20|Paper chromatography|Water front (cm)|Colour band travel (cm)|Use washable marker on paper above a shallow water line. Mark the solvent front at intervals. Measure one colour from the origin and find its travel ratio.
distil|7I:20|Distillation data|Collection time (min)|Condensate (mL)|Read a teacher demonstration of salt water distillation. Compare cumulative collected water with time at steady heating. Discuss where the dissolved salt remains.
plantph|7I:22|Plant indicators|Reference pH|Colour scale code|Compare teacher-supplied red cabbage indicator with pH paper on separate approved food samples. Assign numbered colour swatches and record actual hues in notes. Do not combine samples.
isotopes|10C:18|Relative atomic mass|Heavy isotope (%)|Mean mass (u)|Mix counters representing mass numbers 35 and 37. Count 100 counters in each mixture. Compute a weighted mean and test extreme proportions.
ionic|10C:21|Ionic charge balance|Calcium ions|Chloride ions|Use +2 and −1 charge cards. Count the negative cards required to neutralise a chosen number of positive cards. Derive the simplest formula ratio.
periodic|10C:27 10G:35|Trends in periodicity|Atomic number|Atomic radius (pm)|Use one reference table for the same period. Compare radii across the row. Record outer electron counts and explain exceptions to the trend.
displace|10C:28|Displacement evidence|Element code|Successful displacements|Interpret an instructor-provided set of reaction observations for elements in one family. Count observed displacements per element. Rank reactivity and note inconclusive changes.
strength|10C:33|Acid strength and conductivity|Concentration (mol/L)|Conductivity (mS/cm)|Read matched instrument data for strong and weak acids. Compare readings at equal concentration and temperature. Use separate source series and note the measured pH.
crystal|10C:35 11C:16|Crystallisation of salts|Time (days)|Crystal length (mm)|Observe teacher-prepared table salt crystals through a container. Track the same crystal against a scale at the same time daily. Note changes in solution level.
moisture|10C:36 10G:40|Salts exposed to air|Exposure time (h)|Mass change (g)|Use teacher records of salts in the same humidity. Subtract starting masses and note any changes of appearance. Distinguish moisture uptake from water loss.
`,
);
field(
  "Biology",
  `
kidney|7I:27 11B:45|Kidney filtration model|Bead diameter (mm)|Fraction retained (%)|Model size selection with a sieve and paper beads of known size. Count retained beads from equal batches. Explain which features of a nephron the model omits.
key|11B:19|Dichotomous keys|Key version code|Correct identifications (%)|Build paired yes or no decisions for leaf photographs. Have a classmate classify the same shuffled set with each key. Compare results against the supplied identifications.
quadrat|11B:16 12G:12|Population density by quadrat|Plot code|Plants per m²|Place a one square metre frame at randomly chosen locations in two approved areas. Count one plant type using a consistent boundary rule. Repeat without removing plants.
mitosis|11B:22 12G:15|Mitotic index|Image field code|Dividing cells (%)|Examine labelled prepared root tip micrographs at identical scale. Count dividing cells and all cells in each field. Note chromosome arrangements by stage.
flower|11B:26|Flower structure|Flower type code|Stamen count|Inspect labelled floral photographs with a hand lens or zoom. Count stamens and note pollen position, stigma shape and petal colour. Relate traits to pollination.
fruit|11B:27|Fruit placentation|Fruit code|Seed chambers|Observe prepared fruit sections. Count chambers in comparable cross-sections, sketch seed attachment positions and classify the pattern.
growth|11B:30 10G:25|Plant growth curve|Time (days)|Plant height (cm)|Measure marked classroom plants from soil level to the shoot tip at a fixed time. Compare growth increments with images of seed development. Note leaf number.
metamorphosis|11B:41|Insect life cycles|Day|Body length (mm)|Measure calibrated images from a supplied life history. Record developmental stages. Compare complete and incomplete metamorphosis using observations.
homeostasis|11B:43|Cooling by evaporation|Time (min)|Temperature difference (°C)|Compare damp and dry coverings on identical classroom thermometers in the same airflow. Subtract the wet reading from the dry reading. Discuss limitations as a model of sweating.
`,
);

field(
  "Physics",
  `
flow|11P:12|Continuity of flow|Tube area (cm²)|Mean speed (cm/s)|Use a classroom flow animation or a measured flow table. Divide the volume delivered per second by the cross-section at each location. Test whether area times speed stays constant.
bernoulli|11P:12|Bernoulli pressure change|Speed (m/s)|Pressure drop (Pa)|Read a horizontal water-flow demonstration at the wide and narrow sections. Compare the pressure drop from a nearly stationary reservoir with the square of the local speed. Note flow losses.
trajectory|11P:17 12G:49|Projectile motion from video|Time (s)|Vertical position (m)|Use a scaled video of a basketball pass. Read successive heights from the release point. Record horizontal position in notes. Compare changes of horizontal and vertical speed.
conduction|11P:21|Thermal conduction|Distance from warm end (cm)|Temperature (°C)|Read a teacher demonstration with temperature probes at measured distances along a metal bar. Use one elapsed time and compare conductors of identical dimensions.
convection|11P:21|Convection currents|Elapsed time (s)|Tracer height (mm)|Follow a coloured tracer in video of a classroom convection tank. Measure rise from a fixed mark and record later downward motion. Compare with an unheated control.
radiation|11P:21|Thermal radiation|Time (min)|Temperature (°C)|Compare similar containers with different surface finishes filled by your teacher with warm water. Keep volume, air movement and starting temperature constant. Record the cooling curves.
snell|11P:25|Refraction through glass|Incidence angle (°)|Refraction angle (°)|Trace a teacher-approved light box ray entering a rectangular glass block. Draw the surface normal. Measure both angles from the normal. Compare the ratio of their sines.
depth|11P:25|Real and apparent depth|Real depth (cm)|Apparent depth (cm)|Use a classroom optical scale to compare a submerged marker with a reference viewed near the normal. Measure both depths from the water surface and estimate refractive index.
tir|11P:25|Total internal reflection|Internal angle (°)|Transmitted brightness (%)|Read relative brightness in a semicircular block demonstration as internal incidence increases. Locate the angle where no outgoing ray is visible. Compare with the index of the material.
spectrum|11P:25 12G:51|Dispersion and colour filters|Colour band code|Deviation angle (°)|Use a classroom prism spectrum on a screen. Number bands from red to violet and measure the change in direction from the incident line. Observe which bands remain with a filter.
signal|11P:30|Oscilloscope traces|Period (ms)|Frequency (Hz)|Count horizontal divisions for several full cycles in saved traces. Apply the time scale. Record amplitude separately and compare frequency with reciprocal period.
capacitor|11P:33|Capacitor discharge|Elapsed time (s)|Voltage (V)|Use data from a low-voltage classroom RC trainer. Follow a capacitor initially at 5 V. Record voltage at equal intervals and find the time for a fall to about 37 percent.
capnet|11P:34|Capacitor networks|Identical capacitors|Capacitance (µF)|Use readings from a virtual capacitance meter for identical 10 µF units in series. Compare measurements against the reciprocal sum rule. Contrast with parallel connections.
electromagnet|11P:35 10G:54|Electromagnet strength|Coil turns|Clips lifted|Observe a current-limited school electromagnet demonstration. Change turn count at constant current and core type. Record clip counts and residual attraction after switch-off.
motor|11P:36|Motor effect|Current (A)|Force (N)|Read force sensor data from a teacher demonstration for a wire perpendicular to a fixed field. Keep wire length inside the field constant. Note changes on reversal.
diode|11P:39|Junction diode characteristic|Applied voltage (V)|Current (mA)|Plot supplied current-limited readings covering forward and reverse bias. Identify the region of rapid current increase. Compare with a resistor trace.
dynamics|12P:12 11G:39|Newton’s second law|Net force (N)|Acceleration (m/s²)|Compare recorded motion of a 2 kg classroom cart at different net forces. Calculate acceleration from the change of velocity divided by time. Keep mass fixed.
momentum|12P:13 11G:39|Conservation of momentum|Initial momentum (kg m/s)|Final momentum (kg m/s)|Use time-stamped footage of two colliding carts of known mass. Use one sign convention. Sum both momenta before and after each collision. Compare the totals.
inertia|12P:12 11G:39|Inertia and mass|Cart mass (kg)|Change in speed (m/s)|Use data from equal-duration pushes of the same measured force on carts. Record mass and velocity change. Compare products of mass and change in velocity.
reaction|11G:40 11P:43|Action and reaction|Force on cart A (N)|Force on cart B (N)|Read paired force sensor traces from two interacting model carts. Define one positive direction. Compare simultaneous values, even when the carts have unequal masses.
friction|12P:14 11G:40|Static and sliding friction|Normal force (N)|Pulling force (N)|Use a force gauge to pull a small block horizontally. Record the peak before motion and steady pull in separate trials. Vary load on the same surface and compare ratios.
tension|12P:14|Surface tension|Soap concentration (%)|Drops on a coin|Use equal-sized drops of water or mild soap solution on the same clean coin. Count drops before overflow. Keep dropper height and coin side constant.
capillary|12P:14 10G:21|Capillary rise|Tube radius (mm)|Water rise (mm)|Compare teacher-prepared capillary tubes in the same coloured water. Read meniscus height above the outside level. Compare the product of height and radius.
viscosity|12P:14|Viscous drag|Travel distance (cm)|Transit time (s)|Follow a falling bead between scale marks on video after its speed has stabilised. Compare terminal speeds in two liquids using the same bead and temperature.
circular|12P:16 11G:41|Uniform circular motion|Tangential speed (m/s)|Centripetal force (N)|Use a virtual rotating mass of 0.2 kg on a 0.5 m radius. Vary speed, compare with speed squared and explain the direction of acceleration.
pendulum|12P:16|Simple pendulum|Length (cm)|Period (s)|Time ten small oscillations of a soft bob on a secure classroom stand. Divide by ten. Measure length from pivot to bob centre. Estimate gravity from period squared against length in metres.
float|12P:20|Relative density by flotation|Liquid density (g/mL)|Submerged fraction|Float the same uniform wooden block in water and food-grade brine of measured density. Divide submerged height by full height when stable. Note trapped air.
buoyancy|12P:21|Archimedes’ principle|Displaced volume (mL)|Upthrust (N)|Measure the apparent loss of weight of an object partly immersed in water. Collect displaced water and measure its volume. Keep the object away from the vessel sides.
heat|12P:23|Specific heat capacity|Energy supplied (J)|Temperature rise (°C)|Read a teacher calorimeter dataset for 100 g of water. Subtract starting temperature. Estimate specific heat from energy divided by mass and temperature change. Discuss heat losses.
latent|12P:24|Latent heat of fusion|Ice melted (g)|Energy absorbed (J)|Compare recorded calorimeter measurements for ice already at its melting point. Subtract the baseline energy transfer. Find energy per gram during the plateau.
lens|12P:27 11G:36|Focal length of a converging lens|Object distance (cm)|Image distance (cm)|Use a lit target, convex lens and screen. Move the screen to a sharp image. Measure both distances from the lens centre. Estimate focal length using uv/(u + v). Never focus the Sun.
photo|12P:30|Photoelectric threshold|Frequency (10¹⁴ Hz)|Stopping voltage (V)|Use virtual photocell readings at fixed light intensity for a metal with work function 2 eV. Identify when emission begins. Distinguish zero emission from a positive stopping voltage.
transformer|12P:36|Transformer turns ratio|Secondary turns|Secondary voltage (V)|Read an isolated classroom transformer model with 100 primary turns and a 2 V alternating supply. Compare voltage and turns ratios. Use simulation only outside class.
self|12P:35|Self and mutual induction|Current change rate (A/s)|EMF magnitude (V)|Compare recorded voltage pulses across a coupled coil for different positive current ramps. Keep coil spacing and orientation fixed. Note polarity on decreasing ramps.
powerbill|12P:38 12G:47|Household energy audit|Hours used|Energy (kWh)|Read a 60 W appliance rating from a label or photo. Vary use time and estimate energy. Compare with logged consumption. Use diagrams for domestic wiring and leave mains equipment untouched.
transistor|12P:41|Transistor current gain|Base current (µA)|Collector current (mA)|Study a supplied characteristic table at fixed collector voltage. Compare collector and base currents in common units. Identify where proportional gain fails.
satellite|12P:46|Satellite image comparison|Year|Vegetated area (%)|Use dated satellite images of the same region at matching scale and season. Overlay an equal-area grid and count vegetated squares. Note cloud cover.
wind|11P:41|Wind and local temperature|Surface temperature difference (°C)|Wind speed (m/s)|Match daytime land and water temperature records with wind speed at the same site. Note direction and weather. Explain why association alone cannot establish the cause.
`,
);
field(
  "Chemistry",
  `
mole|11C:11 11G:30|Standard solutions|Solute mass (g)|Concentration (mol/L)|Use teacher-recorded masses for table salt solutions with final volume 250 mL. Divide each mass by 58.44 g/mol and the volume in litres. Compare relative measurement errors.
empirical|11C:11 11G:30|Empirical formula|Element A mass (g)|Element B mass (g)|Use composition data for several portions of the same compound. Divide each mass by its relative atomic mass. Reduce mole ratios to small integers and justify the formula.
titration|11C:12 11G:31|Acid–base titration|Acid aliquot (mL)|Base titre (mL)|Use supervised burette records for a 1 to 1 reaction. Subtract the initial reading from the final reading. Repeat each aliquot and compare concordant titres. For the model use 0.08 M acid and 0.10 M base.
gases|11C:13|Comparing gases|Gas code|Relative density|Use teacher-provided gas property cards and demonstration footage. Compare oxygen, nitrogen and hydrogen at equal pressure and temperature. Note the observed identification evidence. No gas generation.
ions|11C:16 11G:28|Qualitative ion analysis|Unknown code|Matching observations|Compare teacher-provided flame colours, precipitate records and anion tests against a reference table. Count consistent observations per candidate. Explain any ambiguous identification.
decompose|11C:16|Thermal decomposition data|Initial salt mass (g)|Residue mass (g)|Use pre-recorded teacher demonstration balances. Subtract container mass before and after heating. Compare fractional mass loss and interpret the supplied gas test.
solubility|11C:16 11G:29|Solubility curves|Temperature (°C)|Solubility (g/100 g water)|Plot teacher-supplied saturation measurements. Read off solubility at two temperatures and estimate how much crystallises on cooling at fixed solvent mass.
boyle|11C:18|Boyle’s law|Gas volume (mL)|Absolute pressure (kPa)|Use a virtual gas cell or supplied pressure logger readings at constant temperature. Start at 100 kPa and 60 mL. Compare pressure times volume across trials.
charles|11C:18|Charles’s law|Temperature (K)|Gas volume (mL)|Compare gas-volume records at constant pressure for a sample occupying 300 mL at 300 K. Convert Celsius readings to kelvin. Compare volume divided by absolute temperature.
pressurelaw|11C:18|Pressure law|Temperature (K)|Absolute pressure (kPa)|Compare recorded pressures for a fixed amount of gas at fixed volume. Use 100 kPa at 300 K as reference. Work from data only.
gasdiffusion|11C:18|Gas diffusion rates|Molar mass (g/mol)|Relative rate|Use simulated gases under matched conditions. Compare rates relative to a gas of molar mass 28. Plot the ratio against the reciprocal square root of mass.
rates|11C:21 10G:43|Rates and concentration|Reactant concentration (mol/L)|Initial rate (mol/L/s)|Read the early change in concentration per second from supplied reaction curves. Compare equal time windows at fixed temperature. Test a first-order model.
equilibrium|11C:22|Chemical equilibrium|Initial concentration (mol/L)|Equilibrium product (mol/L)|Use a virtual reversible A ⇌ B system starting with A only. At constant temperature take [B]/[A] = 3. Compare equilibrium fractions. Discuss the effects of changing temperature.
organic|11C:26 11G:32|Hydrocarbon structures|Carbon count|Hydrogen count|Build connected carbon chains with four-bond model pieces. Complete remaining bonds with hydrogen. Compare single, double and triple bond models. Record isomers and compare teacher-provided saturation test evidence.
industrial|12C:12|Industrial yield|Theoretical mass (kg)|Actual mass (kg)|Use a published process flow diagram and supplied factory records. Calculate percentage yield by batch. Discuss material losses and pollution controls.
carbon|12C:14 12G:28|Carbon and its oxides|Material code|Density (g/cm³)|Compare data cards for carbon allotropes. Record differences in conductivity and structure. Use a teacher video to compare oxide properties. Do not produce or handle gases.
extraction|12C:15|Metal recovery|Ore mass (kg)|Metal recovered (kg)|Use supplied copper and iron process diagrams and mass balance tables. Calculate recovery for equal ore grades and compare losses at each stage.
enthalpy|12C:18|Enthalpy of neutralisation|Amount reacting (mol)|Heat released (kJ)|Use supplied calorimetry data. Estimate heat gained by solution from mass × 4.18 × temperature rise in joules. Convert to kJ. Give the reaction enthalpy the opposite sign.
dissolve|12C:18|Enthalpy of solution|Solute mass (g)|Temperature change (°C)|Read a teacher-provided calorimeter trace. Subtract starting temperature and compare repeated masses in equal water volumes. Explain the sign of heat transfer.
displacementheat|12C:18|Displacement calorimetry|Reacting amount (mol)|Temperature rise (°C)|Use recorded displacement reactions at constant total solution mass. Identify the peak and baseline on each temperature curve. Estimate energy per mole.
fuel|12C:18|Energy from fuels|Fuel consumed (g)|Heat transferred (kJ)|Use published combustion calorimetry data for equal water masses. Calculate useful heat per gram and explain why it may differ from standard values. No ignition.
cell|12C:21|Electrochemical cells|Potential difference predicted (V)|Open-circuit voltage (V)|Read electrode potential tables for supplied cell diagrams. Subtract anode potential from cathode potential and compare with the measured meter readings. Record polarity.
electrolysis|12C:22 12G:38|Faraday’s law|Charge (C)|Deposited mass (g)|Use recorded copper ion electrolysis measurements. Calculate charge as current times seconds and mass gain by subtraction. Compare with the ideal two-electron prediction. Use records or simulation.
alcohol|12C:29 12G:31|Alkanol series|Carbon count|Boiling point (°C)|Construct straight-chain primary alcohol models. Compare boiling points in standard reference data at common pressure. Explain changes in intermolecular attractions.
ester|12C:31 12G:33|Alkanoic acids and esters|Reactant amount (mol)|Ester recovered (mol)|Use molecular models to account for atoms in ester formation. Compare supplied yield data against the one-to-one upper bound. Use recorded evidence only.
detergent|12C:33 12G:34|Soaps and detergents|Water hardness (mg/L)|Foam height (mm)|Compare supplied soap and detergent trials at matched concentration and agitation. Read foam height after a fixed interval. Note deposits. Discuss why foam alone cannot measure cleaning.
polymer|12C:35 12G:36|Polymer properties|Load (g)|Extension (mm)|Compare teacher-provided equal-size strips of different polymers with small approved loads. Measure stretch without breaking. Use repeat units to model the differences.
`,
);
field(
  "Biology",
  `
membrane|8I:23|Selective membrane model|Time (min)|Mass change (g)|Read a teacher demonstration of a filled dialysis bag immersed in water. Compare mass changes of the model and a water-only control. Explain the effect of a partially permeable boundary.
gasesplant|10B:31|Plant gas exchange|Leaf surface code|Stomata per mm²|Use calibrated leaf micrographs. Count stomata in equal areas on upper and lower surfaces. Compare several fields and note adaptations for gas exchange.
blood|11G:13 10B:38|Circulation and blood groups|Model card code|Matching cards|Use teacher-supplied antigen and antibody symbol cards. Count pairings under a simplified ABO classroom rule. Record which symbols conflict. This is a model exercise only.
traits|12B:12 12G:17|Simulating inheritance|Offspring count|Dominant phenotype (%)|Toss two fair coins for each model offspring of two heterozygous parents. Heads represents the dominant allele. Count outcomes with at least one head. Compare with 75 percent.
variation|12B:12 12G:17|Continuous variation|Length class midpoint (mm)|Leaves in class|Measure a random sample of leaf photographs at a common scale. Group lengths into equal bins. Compare the distribution with a discrete trait such as leaf margin type.
selection|12B:17 12G:20|Natural selection model|Round|Camouflaged tokens (%)|Scatter two colours of paper tokens on a patterned sheet. Remove visible tokens for a fixed interval. Replace each survivor with two of its colour. Track proportions over rounds.
tropism|12B:22 11G:20|Phototropism|Exposure time (h)|Shoot bend (°)|Use time-lapse images of seedlings exposed to light from one side. Measure angle from vertical and compare with overhead illumination. Keep age and light level comparable.
turgor|12B:25|Plant support by turgor|Salt concentration (%)|Tip deflection (mm)|Observe equal teacher-prepared vegetable strips after equal immersion times. Rest each across the same gap. Measure sag from a horizontal line. Compare with water controls.
response|12B:28 11G:23|Reaction time|Trial number|Catch distance (cm)|With a consenting partner, catch a vertically released ruler between finger and thumb. Use an unpredictable release time. Record the distance fallen. Explain why this is a voluntary response.
eye|12B:30 11G:24|Eye accommodation model|Target distance (cm)|Lens power (D)|Use a virtual eye with fixed retinal distance of 2 cm. Determine the focusing power needed for targets at different distances. Explain why a fixed focus blurs some targets.
joint|12B:33 12G:22|Levers in the arm|Load distance (cm)|Muscle force (N)|Use a hinged model forearm with a 4 cm effort arm and a 1 N load. Change load distance from the pivot. Compare measured effort with the moments prediction.
`,
);

field(
  "Physics",
  `
series|7I:31 10P:48|Series and parallel lamps|Number of lamps|Total current (mA)|Use readings from an approved low-voltage circuit simulator. Record current with equal lamps in series. Repeat the comparison in parallel and note differences in brightness.
massweight|7I:17|Mass and weight|Mass (g)|Weight (N)|Zero a classroom spring balance. Compare known small masses weighed on a digital balance with the corresponding force readings. Compare the slope in kilograms with local gravity.
torque|10P:28|Turning effect of a couple|Force separation (m)|Torque (N m)|Apply two equal opposite forces on a classroom turning disc using its gauges. Vary their perpendicular separation and compare torque at a fixed force of 2 N.
internal|10P:48|EMF and internal resistance|Load current (A)|Terminal voltage (V)|Use recorded voltage and current pairs for a cell under different rated loads. Estimate the open-circuit voltage from the intercept and the internal resistance from the negative slope.
doppler|10P:37|Doppler shift in sound|Source speed toward listener (m/s)|Observed frequency (Hz)|Use simulated sound waves for a moving 440 Hz source and stationary listener. Compare the spacing of arriving wavefronts. Assume sound speed of 343 m/s.
shield|10P:41 12C:25|Radiation attenuation|Shield thickness (mm)|Corrected counts per minute|Use a virtual detector. Compare predicted counts after successive layers and find the half-value thickness. Use no physical sources.
diverging|12P:27|Diverging lens image|Object distance (cm)|Signed image distance (cm)|Use a virtual ray diagram for a lens with focal length −10 cm. Trace extensions of outgoing rays and identify the virtual image. Compare with the converging lens trial.
thermal|11P:29|Thermionic emission|Cathode temperature (K)|Current density (A/m²)|Use simulation only. Compare emission from a model surface of work function 4.5 eV. Plot the change with absolute temperature and note the scale of variation.
coulomb|11P:33|Electrostatic force|Charge separation (cm)|Force magnitude (N)|Use two virtual 1 µC charges. Double the separation repeatedly. Compare force ratios and note how changing a sign affects direction.
charging|11P:34|Capacitor charging|Elapsed time (s)|Voltage (V)|Use a 5 V virtual source and an initially uncharged capacitor with time constant 2 s. Compare with discharge at the same times.
rectifier|11P:38|Half-wave rectification|Time (ms)|Output voltage (V)|Read virtual traces of a 50 Hz sine input of peak 5 V and an ideal diode. Identify the conducting half-cycle. Use simulations only.
magnetise|10G:54 11P:35|Magnetisation and retention|Strokes|Clips attracted|Observe teacher demonstrations using soft iron and steel samples of equal size. Compare the number of tiny clips attracted before and after removing the magnet. Record retention.
heating|11G:43|Heating effect of current|Current (A)|Energy transferred (J)|Use a virtual fixed 10 Ω resistor over 30 seconds. Compare energy transfer for several currents with current squared. Do not heat physical wires.
generator|12P:36|Alternating generator|Rotations per second|Peak voltage (V)|Compare simulated output traces at constant field and coil area. Record peak amplitude and count cycles in one second. Note alternating polarity.
wiring|12P:38 12G:47|Domestic wiring diagram|Active appliances|Total power (W)|Use a virtual diagram of identical parallel 60 W lamps. Switch branches on independently. Compare the total with a series model. No work on actual wiring.
`,
);
field(
  "Chemistry",
  `
sieve|7I:21|Sieving mixtures|Mesh opening (mm)|Mass passing (g)|Separate a dry mixture of clean coarse sand and gravel in labelled sieves. Use equal initial portions. Weigh the fraction passing each mesh and compare with retained mass.
magsep|7I:40|Magnetic separation|Pass number|Steel clips recovered|Mix steel and plastic clips. Pass a covered classroom magnet over the mixture at a constant gap. Count the total recovered after each pass and identify remaining material.
settle|7I:20|Settling and decantation|Settling time (min)|Clear layer depth (mm)|Use equal amounts of clean sand and water in a transparent cup. Mark the clear layer at regular times. Compare final clarity before and after gently pouring off the top layer.
fraction|7I:20|Fractional distillation|Distillate collected (mL)|Vapour temperature (°C)|Read a recorded fractional distillation trace. Identify plateaus and relate each to a reference boiling range. No heating or handling of distillates.
melting|8I:16|Impurities and melting point|Impurity fraction (%)|Melting onset (°C)|Compare teacher-supplied cooling curves for pure and impure samples of the same material. Record onset and range. Distinguish a plateau from a sloping transition.
hydration|12C:18|Hydration energy cycle|Amount (mol)|Heat of hydration (kJ)|Use paired dissolution heat records for hydrated and anhydrous forms. Subtract signed heats on the same mole basis. Check that the indirect path balances.
`,
);
field(
  "Biology",
  `
stomata|10B:31|Sites of plant gas exchange|Tissue code|Visible openings per cm²|Use calibrated photos of leaf surfaces and stem lenticels. Count openings within equal areas and explain structural differences.
plantwaste|11B:33|Excretion in plants|Observation day|Leaves shed|Use time-lapse records of marked trees. Count newly shed leaves daily and record signs of other waste products from images. Discuss alternative explanations for leaf loss.
meiosis|11B:22 12G:15|Mitosis versus meiosis|Division number|Chromosomes per daughter cell|Use paired coloured counters to represent three chromosome pairs. Trace one mitotic and two meiotic divisions. Count chromosomes per cell and compare daughter cell numbers.
animal|10B:41 11G:15|Respiratory surfaces|Image code|Surface length (mm)|Trace folded gill or lung surfaces on calibrated diagrams with string. Compare boundary lengths across equal-width fields. Identify adaptations for diffusion.
nastic|12B:23|Nastic response|Time after stimulus (s)|Leaf angle (°)|Read time-lapse photographs of a responsive plant. Measure the angle between leaflets before and after the event. Compare with a directional growth response.
sense|12B:30 11G:24|Visual blind spot model|Viewing distance (cm)|Blind spot offset (cm)|Use a classroom visual-field chart with a fixed cross and movable dot. At each distance record the offset at which a dot disappears during steady fixation. Compare ratios. This is a perception demonstration.
`,
);
function model(id, min, max, initial, model, run) {
  const e = experiments.find((e) => e.id === id);
  Object.assign(e, { min, max, initial, model, run });
}
model(
  "spring",
  0,
  4,
  1,
  "Ideal spring with stiffness 50 N/m. Extension = force ÷ stiffness.",
  (x) => 2 * x,
);
model(
  "waterpressure",
  0,
  100,
  10,
  "Fresh water, ρ = 1000 kg/m³. Gauge pressure = ρgh.",
  (x) => 98.1 * x,
);
model(
  "massweight",
  0,
  500,
  100,
  "Weight = mass in kilograms × 9.81 m/s².",
  (x) => 0.00981 * x,
);
model(
  "motion",
  0,
  10,
  2,
  "Cart travels at a constant 2 m/s from zero.",
  (x) => 2 * x,
);
model(
  "gravity",
  0,
  1,
  0.3,
  "From rest with no drag. Distance = ½gt².",
  (x) => 4.905 * x * x,
);
model(
  "pascal",
  0,
  10,
  2,
  "Ideal incompressible fluid and a 3 to 1 area ratio.",
  (x) => 3 * x,
);
model(
  "moments",
  0,
  45,
  10,
  "Equal opposing moments with a 2 N counterweight and a 1 N load.",
  (x) => x / 2,
);
model(
  "pulley",
  1,
  8,
  2,
  "Frictionless supports share a 4 N load equally.",
  (x) => 4 / x,
);
model("torque", 0, 1, 0.2, "Couple moment = force × separation.", (x) => 2 * x);
model(
  "decay",
  0,
  12,
  1,
  "Independent coin tosses for 100 starting counters. Whole rounds only.",
  (x) =>
    Array.from({ length: 100 }, () => Number(Math.random() < 2 ** -x)).reduce(
      (a, b) => a + b,
      0,
    ),
);
model(
  "shield",
  0,
  50,
  10,
  "Ideal attenuation with 1000 initial counts per minute and 5 mm half-value thickness.",
  (x) => 1000 * 2 ** (-x / 5),
);
model(
  "standing",
  1,
  10,
  2,
  "Fixed ends, 1 m string and 80 m/s wave speed. Use whole modes.",
  (x) => 40 * x,
);
model(
  "echo",
  1,
  100,
  20,
  "Round trip through air at 343 m/s.",
  (x) => (2000 * x) / 343,
);
model(
  "ohm",
  0,
  3,
  1,
  "100 Ω fixed resistor, I = V/R in amperes.",
  (x) => 10 * x,
);
model(
  "network",
  1,
  10,
  2,
  "Equal 100 Ω resistors in parallel. Use whole counts.",
  (x) => 100 / x,
);
model(
  "bridge",
  1,
  99,
  50,
  "Balanced ratio R / 10 = L / (100 − L).",
  (x) => (10 * x) / (100 - x),
);
model(
  "internal",
  0,
  0.5,
  0.1,
  "Ideal EMF 1.5 V, internal resistance 0.6 Ω.",
  (x) => 1.5 - 0.6 * x,
);
model(
  "doppler",
  0,
  60,
  20,
  "Approaching subsonic source. Frequency = 440 × 343 / (343 − speed).",
  (x) => (440 * 343) / (343 - x),
);
model(
  "orbit",
  0.1,
  40,
  1,
  "Circular orbits around one solar mass. T² = r³.",
  (x) => x ** 1.5,
);
model("flow", 1, 10, 3, "Incompressible flow of 60 cm³/s.", (x) => 60 / x);
model(
  "bernoulli",
  0,
  10,
  2,
  "Ideal horizontal flow with water density 1000 kg/m³.",
  (x) => 500 * x * x,
);
model(
  "trajectory",
  0,
  1.2,
  0.4,
  "Initial upward speed 6 m/s. Ignore drag and measure height relative to release.",
  (x) => 6 * x - 4.905 * x * x,
);
model(
  "snell",
  0,
  89,
  30,
  "Air into glass of index 1.5. Apply Snell’s law.",
  (x) => (Math.asin(Math.sin((x * Math.PI) / 180) / 1.5) * 180) / Math.PI,
);
model(
  "depth",
  1,
  50,
  10,
  "Near normal viewing in water with index 4/3.",
  (x) => 0.75 * x,
);
model(
  "signal",
  0.1,
  50,
  10,
  "Frequency = 1 / period in seconds.",
  (x) => 1000 / x,
);
model(
  "thermal",
  1000,
  2800,
  2000,
  "Richardson model with A = 1.2 × 10⁶ A m⁻² K⁻².",
  (x) => 1.2e6 * x * x * Math.exp(-4.5 / (8.617333e-5 * x)),
);
model(
  "capacitor",
  0,
  14,
  2,
  "Exponential discharge with time constant 2 s.",
  (x) => 5 * Math.exp(-x / 2),
);
model(
  "charging",
  0,
  14,
  2,
  "Exponential charging towards 5 V.",
  (x) => 5 * (1 - Math.exp(-x / 2)),
);
model(
  "capnet",
  1,
  12,
  2,
  "Series capacitors, each 10 µF. Use whole counts.",
  (x) => 10 / x,
);
model(
  "coulomb",
  1,
  100,
  10,
  "Coulomb law in vacuum. k ≈ 8.99 × 10⁹.",
  (x) => 89.9 / x ** 2,
);
model("rectifier", 0, 60, 5, "Ideal diode with no forward drop.", (x) =>
  Math.max(0, 5 * Math.sin((Math.PI * x) / 10)),
);
model(
  "motor",
  0,
  2,
  0.5,
  "F = BIL for B = 0.3 T and length 0.1 m.",
  (x) => 0.03 * x,
);
model("dynamics", 0, 12, 4, "Net force divided by mass 2 kg.", (x) => x / 2);
model(
  "momentum",
  -5,
  5,
  1,
  "Closed cart system with no external impulse.",
  (x) => x,
);
model(
  "inertia",
  0.5,
  5,
  1,
  "Impulse of 2 N s with constant mass.",
  (x) => 2 / x,
);
model(
  "reaction",
  -5,
  5,
  2,
  "Equal and opposite forces in one dimension.",
  (x) => -x,
);
model(
  "friction",
  1,
  20,
  5,
  "Sliding friction on a level surface with coefficient 0.35.",
  (x) => 0.35 * x,
);
model(
  "circular",
  0,
  5,
  2,
  "Radial force = mass × speed² / radius.",
  (x) => 0.4 * x * x,
);
model(
  "pendulum",
  10,
  200,
  50,
  "Small swing period = 2π√(length / g) with length in metres.",
  (x) => 2 * Math.PI * Math.sqrt(x / 981),
);
model(
  "float",
  1,
  1.2,
  1,
  "Block density 0.8 g/mL and uniform cross-section.",
  (x) => 0.8 / x,
);
model(
  "buoyancy",
  0,
  500,
  100,
  "Upthrust equals weight of fresh water displaced.",
  (x) => 0.00981 * x,
);
model(
  "heat",
  0,
  10000,
  4180,
  "Ignore heat losses and container heat capacity. Specific heat 4.18 J/g°C.",
  (x) => x / 418,
);
model(
  "latent",
  0,
  50,
  10,
  "Pure ice at 0 °C, latent heat 334 J/g.",
  (x) => 334 * x,
);
model(
  "lens",
  11,
  100,
  20,
  "Thin converging lens with focal length 10 cm.",
  (x) => (10 * x) / (x - 10),
);
model(
  "diverging",
  1,
  100,
  20,
  "Thin diverging lens with focal length −10 cm.",
  (x) => (-10 * x) / (x + 10),
);
model(
  "mirror",
  11,
  100,
  20,
  "Paraxial rays and concave mirror of focal length 10 cm.",
  (x) => (10 * x) / (x - 10),
);
model(
  "photo",
  1,
  20,
  6,
  "Photon energy minus work function. Zero below threshold denotes no emission.",
  (x) => Math.max(0, 0.41356677 * x - 2),
);
model(
  "transformer",
  1,
  300,
  50,
  "Ideal transformer with no losses.",
  (x) => 0.02 * x,
);
model(
  "self",
  0,
  100,
  20,
  "Magnitude of induced EMF with mutual inductance 0.05 H.",
  (x) => 0.05 * x,
);
model(
  "powerbill",
  0,
  24,
  3,
  "A steady 60 W load for the selected duration.",
  (x) => 0.06 * x,
);
model("heating", 0, 1, 0.5, "Energy = I²Rt.", (x) => 300 * x * x);
model(
  "generator",
  0,
  50,
  5,
  "Peak EMF = 2πfNBA, NBA = 0.05 Wb-turn.",
  (x) => 0.1 * Math.PI * x,
);
model(
  "wiring",
  1,
  10,
  2,
  "Constant voltage and equal parallel loads. Use whole counts.",
  (x) => 60 * x,
);
model(
  "isotopes",
  0,
  100,
  25,
  "Weighted mean using nominal isotope masses.",
  (x) => 35 + 0.02 * x,
);
model(
  "ionic",
  1,
  25,
  3,
  "Neutral formula units with two negative charges per calcium ion.",
  (x) => 2 * x,
);
model(
  "mole",
  0,
  10,
  1,
  "Assume a final volume of 0.25 L.",
  (x) => x / (58.44 * 0.25),
);
model(
  "titration",
  1,
  50,
  25,
  "Equivalence with a one-to-one reaction. Compare moles, not volumes.",
  (x) => 0.8 * x,
);
model("boyle", 30, 120, 60, "Ideal gas, PV = 6000 kPa mL.", (x) => 6000 / x);
model(
  "charles",
  150,
  600,
  300,
  "Ideal gas with constant V/T of 1 mL/K.",
  (x) => x,
);
model(
  "pressurelaw",
  150,
  600,
  300,
  "Ideal gas with constant P/T of 1/3 kPa/K.",
  (x) => x / 3,
);
model(
  "gasdiffusion",
  2,
  150,
  32,
  "Graham’s ideal effusion law used as a comparison model.",
  (x) => Math.sqrt(28 / x),
);
model(
  "rates",
  0,
  2,
  0.5,
  "First-order loss with rate constant 0.03 s⁻¹.",
  (x) => 0.03 * x,
);
model(
  "equilibrium",
  0,
  5,
  1,
  "One-to-one conversion, closed system with constant volume.",
  (x) => 0.75 * x,
);
model(
  "organic",
  1,
  20,
  5,
  "Straight-chain saturated alkanes. Whole carbon counts only.",
  (x) => 2 * x + 2,
);
model(
  "enthalpy",
  0,
  0.1,
  0.02,
  "Ideal strong acid and strong base, 57 kJ released per mol.",
  (x) => 57 * x,
);
model(
  "electrolysis",
  0,
  10000,
  1000,
  "Ideal copper deposition with 100% efficiency and 2 electrons per copper ion.",
  (x) => (63.546 * x) / (2 * 96485),
);
model(
  "scale",
  40,
  400,
  100,
  "A microscope with field number 18 mm and a 10× eyepiece.",
  (x) => 180 / x,
);
model("cellsize", 1, 50, 10, "A calibrated field 500 µm wide.", (x) => 500 / x);
model(
  "diffusion",
  0,
  600,
  60,
  "Ideal two-dimensional diffusion. RMS radius √(4Dt) with example D = 0.001 mm²/s. A visible colour boundary is only a proxy.",
  (x) => Math.sqrt(0.004 * x),
);
model(
  "circulation",
  40,
  160,
  70,
  "Fixed 70 mL stroke volume, ideal pump.",
  (x) => 70 * x,
);
model(
  "traits",
  1,
  10000,
  100,
  "Independent model offspring with dominant probability 0.75. Use whole counts.",
  (x) => {
    let n = 0;
    for (let i = 0; i < x; i++) if (Math.random() < 0.75) n++;
    return (100 * n) / x;
  },
);
model(
  "eye",
  10,
  200,
  25,
  "Thin lens power = reciprocal target distance plus reciprocal retinal distance in metres.",
  (x) => 50 + 100 / x,
);
model(
  "joint",
  1,
  40,
  20,
  "Massless horizontal lever, perpendicular forces.",
  (x) => x / 4,
);
const integers = new Set(
  "decay standing network capnet wiring ionic organic cellsize traits transformer".split(
    " ",
  ),
);
field(
  "Biology",
  `
transect|11B:16 12G:12|Vegetation along a transect|Distance along tape (m)|Ground cover (%)|In an approved area, lay a tape across a light gradient. At regular intervals use a gridded quadrat. Count squares at least half covered by the same plant type. Record shade and moisture as possible confounders.
herbarium|10B:17 11B:21|Photographic herbarium|Plant code|Vein count|Build a photographic collection with a scale. Compare leaves at similar maturity, count main lateral veins on one side, and record margins and habitat. Use an identification key to check names.
apical|11B:30|Apical dominance|Day|Side shoots|Use paired dated images of intact and previously pruned plants. Count growing side shoots on matched stems. Record which group each observation comes from and compare changes from day zero.
rootpressure|10B:29 11B:33|Guttation and root pressure|Time after dawn (min)|Droplets at leaf edges|Count separate droplets along the same marked section of leaf margin in timed photographs. Compare with droplets on non-living surfaces and distinguish guttation from dew.
stages|11B:29 10G:26|Epigeal and hypogeal emergence|Day|Cotyledon height (mm)|Compare time-lapse images of two seed types with a fixed ground line. Score heights below the line as negative. Identify which segment elongates in each sequence.
taxis|12B:28|Directional responses in animals|Time (s)|Animals in lit half (%)|Use classroom video of an animal choice chamber. Count individuals in each half at regular times and note whether a light switch changes the distribution. Do not handle animals.
ear|12B:30 11G:24|Vibration and the ear|Source distance (cm)|Sound level (dB)|Use a quiet fixed speaker and a classroom sound meter. Keep orientation and background constant. Compare changes as distance doubles. Use a model to trace the path to the inner ear.
support|12B:25|Plant support structures|Stem code|Bending angle (°)|Use teacher-provided stem photographs with the same small applied load. Measure deflection from vertical and compare tissue patterns in matching stem sections.
heartpath|10B:38 11G:14|Comparative anatomy of the heart|Animal group code|Heart chambers|Use labelled classroom diagrams of fish, amphibian and mammalian circulation. Count chambers and trace the paths to respiratory surfaces and body. Explain any mixing.
lungmodel|10B:41 11G:16|Respiratory system models|Rib cage model width (cm)|Enclosed volume (cm³)|Compare scale models of inhalation and exhalation. Use measured dimensions to estimate volume by approximating each chest as a cylinder. Discuss diaphragm movement.
`,
);
field(
  "Chemistry",
  `
saltprep|10C:35 11C:16|Soluble salt preparation evidence|Theoretical yield (g)|Dry crystals (g)|Compare supervised class records from direct combination and acid reactions. Identify separation and crystallisation stages on a flow chart. Calculate percentage yield for each route using supplied masses.
precipitate|10C:36 11C:16|Precipitation and insoluble salts|Limiting amount (mmol)|Dry precipitate (g)|Use teacher-provided precipitation data. Subtract dry filter mass from combined mass. Compare recovered mass per millimole and explain why the filtrate is excluded.
redox|11C:12 12C:21|Redox titration records|Aliquot (mL)|Titre (mL)|Use an instructor-supplied redox titration table with half-equations. Compare repeated endpoint volumes. Balance electrons and use the mole ratio to infer the unknown concentration.
temprate|10G:43 11C:21|Reaction rate and temperature|Temperature (°C)|Endpoint time (s)|Use teacher-recorded trials for one reaction at a fixed concentration. Compare the reciprocal of time to a common endpoint. Record whether the same catalyst was present.
catalyst|10G:43 11C:21|Catalysts and reaction rates|Catalyst mass (g)|Initial rate (mL/s)|Compare supplied gas volume curves at constant temperature and reactant amount. Estimate first-interval slopes. Include the uncatalysed control and compare final volumes.
soap|12C:33 12G:34|Detergent preparation and recovery|Starting batch mass (g)|Product mass (g)|Use a teacher demonstration record. Compare quantities before and after separation and drying. Explain changes in mass. Compare product behaviour with a soapless detergent using supplied samples of results.
gasratio|11C:19|Combining gas volumes|Starting volume (mL)|Product volume (mL)|Use molecule cards for a supplied balanced gas reaction. Count products for different starting amounts at the same temperature and pressure, with the other reactant in excess.
half|12C:25 10P:41|Half-life from background-corrected data|Elapsed time (min)|Net count rate per min|Use virtual detector readings with background subtracted. Find the intervals over which the rate halves independently of the starting time. Work with simulated data only.
`,
);
field(
  "Physics",
  `
sound|9I:33|Pitch of a vibrating ruler|Overhang (cm)|Frequency (Hz)|Use a flexible plastic ruler held securely at a desk edge. Gently displace the free end and use a classroom frequency meter. Keep the ruler and starting displacement the same.
solar|8I:28|Light to electrical energy|Light level (lux)|Output voltage (V)|Compare a miniature classroom solar cell at different daylight intensities with the same load. Record the voltage using an approved meter and note shading.
expansionwater|10P:25|Thermal expansion of liquids|Temperature change (°C)|Liquid level change (mm)|Read a teacher demonstration with a graduated expansion tube. Compare liquids of equal starting volume at the same temperature changes. Account for expansion of the vessel.
incline|11P:17|Acceleration on an incline|Inclination angle (°)|Acceleration (m/s²)|Use recorded travel times from rest over a known distance down a short ramp. Calculate twice the distance divided by time squared. Compare with the ideal frictionless model.
optic|11P:25|Refraction and critical angle|Refractive index|Critical angle (°)|Read the last transmitted ray in a simulated dense-to-air boundary. Compare different transparent media and test the reciprocal sine relationship.
capacitorarea|11P:34|Parallel plate capacitance|Plate overlap (cm²)|Capacitance (pF)|Use a virtual air-gap capacitor with fixed 1 mm separation. Change overlap while holding the gap constant and compare capacitance per unit area.
thermalpower|11G:43|Heating and resistance|Resistance (Ω)|Power (W)|Use a virtual circuit supplying a fixed 0.2 A. Compare power dissipation for different resistors with the heating effect experiment at fixed resistance.
`,
);
model(
  "incline",
  0,
  45,
  15,
  "No friction. Acceleration is g sin θ.",
  (x) => 9.81 * Math.sin((x * Math.PI) / 180),
);
model(
  "optic",
  1.01,
  2.5,
  1.5,
  "Light travels into air with refractive index 1.",
  (x) => (Math.asin(1 / x) * 180) / Math.PI,
);
model(
  "capacitorarea",
  1,
  100,
  20,
  "Neglect fringing fields. C = ε₀A/d.",
  (x) => 0.8854 * x,
);
model("thermalpower", 1, 100, 20, "Electrical power = I²R.", (x) => 0.04 * x);
model(
  "half",
  0,
  60,
  5,
  "Expected count rate for a half-life of 10 minutes.",
  (x) => 800 * 2 ** (-x / 10),
);
experiments.sort(
  (a, b) => (parseInt(a.refs[0]) || 13) - (parseInt(b.refs[0]) || 13),
);

// Small invented classroom datasets for analysis practice, never inserted into measured trials.
const examples = `
cells|1 plant, 2 animal. Compare the counts of visible walls out of 10 cells.|1:90 1:100 2:0 2:0
osmosis|Same size strips and duration. Estimate the salt concentration giving no net change.|0:9 0.5:5 1:1 1.5:-3 2:-7
leaf|1 sun, 2 shade. Do the ranges overlap?|1:17 1:21 1:23 2:22 2:28 2:30
starch|Equal leaf areas and light intensity. Compare darkness with prolonged illumination.|0:0 2:15 4:58 6:76
chlorophyll|Equal light exposure, different green fractions. What would a dark control show?|0:0 25:21 50:42 75:68 100:93
co2plant|Same light exposure. Check whether equal increases in concentration give equal changes in area.|100:8 300:27 500:47 700:55
teeth|1 browsing model, 2 predator model. Compare grinding teeth per jaw.|1:12 2:8
food|Codes 1 to 3 represent three labels. Observed positives were starch, then protein and fat, then reducing sugar. Which tests were negative?|1:1 2:2 3:1
enzyme|Same endpoint and pH. Locate the shortest time. Do not extrapolate beyond the observations.|10:92 20:54 30:31 40:23 50:65
vascular|1 ring arrangement, 2 scattered. Consider differences within each sample type.|1:8 1:9 2:18 2:24
girdle|Differences measured above minus below. What baseline should an intact stem provide?|0:0 5:0.5 10:1.1 15:2
respiration|Gas displacement series. What is the change per minute in the first and last intervals?|0:0 5:6 10:11 15:14
breathing|Check for proportional change as the membrane is displaced.|0:1 1:2 2:2.8 3:3.1
rq|Two sets of paired volume readings. Compare the first two ratios with the final two.|10:10 15:15 20:14 30:21
germination|Twenty seeds recorded in a well-watered tray. Calculate how many seeds had emerged on day four.|0:0 2:10 4:55 6:85 8:90
boil|Fixed pressure. Estimate the temperature difference between water and the highest concentration.|0:100 10:100.16 20:100.33 30:100.5
fire|Recorded times for covers of equal shape. Identify one reason these times would vary across trials.|100:3 200:6 300:8 400:10
rust|Image scores from one humid environment. Choose a suitable dry control.|0:0 2:5 4:14 6:30
bond|1 distilled water, 2 sugar solution, 3 table salt solution. Which contains most mobile ions?|1:2 2:5 3:1200
indicator|1 water, 2 diluted food vinegar, 3 baking soda solution. Match each to an acid, base or neutral sample.|1:7 2:3 3:8
rate|Matched tablet masses in identical open cups. Compare whole and divided tablets.|1:90 2:63 4:46 8:32
circuit|0 open, 1 closed. Compare the measured current with the lamp state.|0:0 1:81 0:0 1:80
slinky|Read transit times for a wave pulse. Convert the gradient to speed.|0:0 1:0.25 2:0.51 3:0.74
atmosphere|Compare measured pressure at different station heights on the same day.|0:1013 500:954 1000:899 1800:815
stress|Divide stress by fractional strain, not percentage, to estimate modulus.|0:0 0.02:40 0.04:80 0.06:120
temperature|Check for a constant offset between a sensor and reference.|10:10.4 20:20.5 30:30.5 40:40.4
expansion|Find expansion per kelvin for a metre-long rod.|0:0 10:0.12 20:0.24 30:0.36
anomaly|Find the temperature of maximum density from the readings.|0:999.84 2:999.94 4:999.97 6:999.94 8:999.85
ripple|Compare frequency times wavelength at fixed depth.|2:10 4:5 5:4 8:2.5
semiconductor|Compare resistance differences for equal temperature increments.|10:20170 20:12540 30:8030 40:5300
induction|One motion direction and the same magnet. How could the sign of the pulse be tested?|0:0 5:8 10:15 20:31
distil|Steady collection begins after a short delay. Estimate average collection rate.|0:0 2:0 4:6 6:12 8:18
periodic|Atomic numbers 11–14. Use these example radii to identify the trend.|11:186 12:160 13:143 14:118
displace|Four coded elements tested against the others. Order the elements by reactivity.|1:1 2:3 3:0 4:2
strength|One acid series. Explain why comparison of different acids would need matched concentration.|0.001:0.42 0.002:0.84 0.005:2.08 0.01:4.12
moisture|Check for a change in rate over time at constant humidity.|0:0 2:0.3 4:0.5 6:0.6
mitosis|Fields 1 and 2 near a growing tip, 3 and 4 further away. Compare group means.|1:14 2:18 3:5 4:4
growth|Identify the fastest two-day growth interval.|0:0 2:0.5 4:2.1 6:5.7 8:7.8 10:8.2
metamorphosis|Larval length recorded up to the next stage. Which interval shows the fastest growth?|1:3 3:5 5:10 7:16
conduction|At one moment along a bar. Estimate the temperature gradient.|0:55 5:47 10:40 15:35
convection|Look for a change in direction in a circulating fluid.|0:0 4:12 8:23 12:25 16:19
radiation|An example cooling curve. How does the rate change as the container cools?|0:40 5:36 10:33 15:31
tir|Estimate the critical angle interval. Brightness refers to the transmitted ray.|30:92 38:81 41:62 42:0 45:0
spectrum|Bands 1–4 are red, yellow, blue and violet. Which deviates most?|1:39 2:40 3:41.5 4:42
electromagnet|Check whether doubling turns doubles the number of clips.|20:3 40:6 60:8 80:9
diode|A simplified characteristic. Compare reverse bias and positive voltage above 0.6 V.|-1:-0.001 0:0 0.4:0.02 0.5:0.2 0.6:2 0.7:15
viscosity|After steady motion begins, estimate terminal speed.|2:0.8 4:1.6 6:2.4 8:3.2
transistor|Convert mA to µA before calculating current gain. Identify saturation.|10:1 20:2 30:3 40:3.5 50:3.5
satellite|Same grid at each date. Estimate the change in percentage points.|2010:62 2015:58 2020:54 2025:51
wind|The same coastal location at several times. Is the trend strictly increasing?|1:1.2 3:2 5:3.5 7:3.3
empirical|A has relative atomic mass 12 and B has 16. Compare ratios after conversion to moles.|3:8 6:16 9:24
gases|1 oxygen, 2 nitrogen, 3 hydrogen. Compare relative density against air = 1.|1:1.1 2:0.97 3:0.07
ions|Codes 1, 2 and 3 match one, three and two reference features. Explain why identification may require another observation.|1:1 2:3 3:2
decompose|Tare-corrected readings. Estimate the percentage lost in each trial.|1:0.56 2:1.12 3:1.68
solubility|A fictional solid. How much crystallises from 100 g water on cooling from 60 to 20 °C?|10:15 20:22 40:40 60:68 80:104
industrial|Compute efficiency and explain why a large output can mask a lower percentage yield.|100:85 200:150 300:246
carbon|1 graphite, 2 diamond. Consider a structural explanation for the difference.|1:2.2 2:3.5
extraction|Assume a feed grade of 5 percent metal by mass. Calculate the proportion recovered.|100:4 200:8.4 300:12
dissolve|A temperature decrease at constant water mass. Is the change endothermic or exothermic?|0:0 1:-0.6 2:-1.2 3:-1.7
displacementheat|Assume 100 g solution with specific heat 4.18 J/g°C. Infer energy per mole.|0.005:2.5 0.01:5 0.015:7.5
fuel|Find heat delivered per gram and suggest a cause of variation.|0.5:8 1:17 1.5:24
cell|Compare measured and ideal open circuit voltages. Which pair has the largest absolute discrepancy?|0.34:0.3 0.76:0.72 1.1:1.03
alcohol|Straight-chain primary alcohols at common pressure. Check whether the increase is linear.|1:64.7 2:78.4 3:97.2 4:117.7
ester|One-to-one theoretical ratio. Compare percent yields at matched conditions.|0.1:0.06 0.2:0.13 0.3:0.19
detergent|One soap at different hardness levels. How would you test whether the pattern holds for a second product?|0:46 50:35 100:22 150:9
membrane|Compare changes per minute early and late in the observation.|0:0 5:1.2 10:2 15:2.4
gasesplant|1 upper and 2 lower surface. Account for field-to-field differences.|1:18 1:16 2:160 2:142
tropism|Angles towards the light are positive. Locate the interval of greatest change.|0:0 3:4 6:15 9:24 12:28
turgor|Find the relationship between loss of support and the external solution.|0:1 0.5:2 1:4 1.5:7
fraction|Identify two nearly constant temperature intervals.|5:78 10:78.3 15:79 20:92 25:99 30:99.5
melting|Compare melting onset with the pure sample at zero impurity.|0:60 1:58 2:56 3:53
hydration|Anhydrous minus hydrated dissolution heat. Calculate molar hydration enthalpy.|0.05:-4 0.1:-8 0.15:-12
apical|Matched observations of one pruned plant. What untreated comparison is needed?|0:0 4:1 8:3 12:4
rootpressure|A marked leaf edge as the air warms. Explain possible confounding by evaporation.|0:12 15:8 30:5 45:1
stages|The ground line is zero. Which emergence pattern is consistent with the signs?|1:-12 3:-4 5:8 7:26
taxis|A light switched sides at second 30. What would a random distribution look like?|0:50 10:35 20:20 30:80 40:60 50:30
support|Codes 1 and 2 represent stems of different cross-section but equal length. Compare means.|1:12 1:14 2:6 2:5
saltprep|For each record compare recovered and theoretical amounts.|2:1.6 4:3.4 6:4.5
precipitate|Find precipitate mass per millimole and assess proportionality.|1:0.1 2:0.19 3:0.3
redox|For a one-to-one example, compare the titre to aliquot ratio.|5:4 10:7.9 15:12.1
temprate|Compare the reciprocal of the time at equal temperature intervals.|15:120 25:65 35:34 45:18
catalyst|Zero mass represents the control. Does doubling mass always double rate?|0:0.1 0.2:0.5 0.4:0.85 0.6:1
soap|Compare dry recovered masses. What accounts for differences in initial water content?|10:5 20:11 30:15
expansionwater|One liquid and a reference tube. Plot the height difference against temperature change.|0:0 5:2 10:4.2 15:6.7
`;
const extra = `
density|Estimate the density from mass divided by volume. Check whether it is consistent across trials.|5:13.5 10:27.2 15:40.4
length|Estimate the thickness of one sheet. Which stack reduces rounding error?|10:1 50:5 100:10.2 200:20.3
volume|Check the mass expected for the indicated volume. Which mark has the largest error?|20:19.7 50:49.9 100:101
magnet|How far can the magnet be from the clips before the effect disappears?|0:9 2:6 4:3 6:1 8:0
poles|1 like poles, 2 unlike. The starting gap was 20 mm.|1:48 1:51 2:0 2:0
saltwater|Calculate the estimated initial salt concentration in g/L.|25:0.75 50:1.49 75:2.26
filter|How much sand was lost in each transfer? Explain why wet paper would bias results.|2:1.9 4:3.9 6:5.8
chromatography|Calculate the ratio of dye travel to water travel. Is the ratio approximately constant?|2:1.3 4:2.6 6:3.8
plantph|Codes for the chosen chart are 1 pink, 2 purple and 3 blue. Infer the neutral colour.|3:1 7:2 9:3
kidney|Assume 2 mm openings. Compare retention of large and small beads.|1:0 1.5:5 2.5:100 3:100
series|Use the readings for a series circuit and compare against an ideal constant-resistance model.|1:90 2:46 3:31 4:23
sieve|The sample starts at 50 g. Which mesh passes about half the mixture?|0.5:4 1:12 2:26 4:43
magsep|There were initially 20 steel clips. How many remain after three passes?|1:12 2:17 3:19 4:20
settle|When does the clear layer stop growing noticeably?|0:0 1:15 2:28 3:32 4:33
particles|Compare oxygen and hydrogen counts implied by the totals.|1:3 3:9 5:15
phase|During which readings could ice and water have coexisted?|0:0 2:0 4:0 6:4 8:9
change|1 salt, 2 sand. Both samples started at 5 g. Estimate the loss and suggest an explanation.|1:4.8 1:4.9 2:4.7 2:4.9
conversion|Compare the ratio of rolling distance to release height.|2:18 4:37 6:55 8:72
solid|Does doubling the area halve the indentation? Is clay depth a direct pressure reading?|10:7 20:4 40:2.5
solar|Do equal increments of light give equal increments of voltage?|100:0.18 200:0.32 300:0.4 400:0.44
pollination|Counts are cumulative. Compare visit rates for the three intervals.|5:3 10:8 15:12
seedwind|Keep release height fixed. Compare the effect of longer wings.|1:12 2:20 3:24 4:25
foodweb|The starting web has 15 feeding links. Which removal causes the greatest change?|0:15 1:13 2:8 3:5
metals|Use 10 cm³ of each material. Code 1 aluminium, 2 iron and 3 copper. Find densities.|1:27 2:78.7 3:89.6
hardness|1 untreated, 2 softened, 3 distilled water. Which sample uses the most soap?|1:15 2:6 3:4
convex|Compare field of view as the observer moves away.|10:16 20:12 30:9
sound|Compare pitch as more ruler length is free to vibrate.|6:220 9:99 12:55
survey|Compare added area with the number of new plant types found.|1:4 2:7 4:10 8:12
xylem|Does colour continue to rise at a constant rate?|0:0 15:12 30:22 45:29
transpiration|Estimate the loss per square centimetre. The blank has been subtracted.|10:0.2 20:0.41 40:0.78
beaks|1 spoon, 2 tongs. Compare variation as well as averages.|1:9 1:12 2:6 2:7
balance|Check which suspension point produces the largest discrepancy.|1:1 2:1.5 3:0.5
stability|For a fixed centre height, compare tipping angles.|2:11 4:22 6:31 8:39
power|The task transfers 12 J. Verify the calculated power in each run.|2:6 3:4 4:3 6:2
charge|How might humidity affect repeatability?|0:0 5:3 10:7 15:8
electroscope|Estimate how the angle changes as the charged rod approaches.|1:35 2:21 4:8 8:2
wire|Use cross-section 0.25 mm² to infer resistivity.|0.25:1.1 0.5:2.2 0.75:3.3 1:4.4
climate|Illustrative dark surface results. Describe a control for the comparison.|0:0 2:1.5 4:2.8 6:3.5
crystal|Compare each day’s increase in length.|0:0.4 1:0.8 2:1.4 3:1.9
magnetise|Record residual attraction after removal of the magnet. Find the onset of a plateau.|0:0 5:2 10:4 15:4
stomata|1 leaf surface, 2 bark. Compare equal areas.|1:7600 1:7900 2:12 2:10
animal|1 folded, 2 relatively smooth boundary. Both span a field 5 mm wide.|1:23 1:26 2:6 2:5
herbarium|Two coded species, with three leaves from each. Which shows greater variation?|1:8 1:9 1:10 2:14 2:18 2:15
heartpath|1 fish, 2 amphibian, 3 mammal. Compare the number of chambers to the circulation routes.|1:2 2:3 3:4
lungmodel|For cylinders of height 10 cm check the effect of radius on volume.|4:125.7 5:196.3 6:282.7
key|Compare two identification keys used by two classmates each.|1:70 1:80 2:90 2:85
quadrat|Compare shaded plot 1 with open plot 2. Are the samples sufficient to generalise?|1:7 1:9 1:5 2:12 2:18 2:11
flower|Compare two flower types. What further evidence would identify the pollination mechanism?|1:6 1:6 2:10 2:9
fruit|Compare sections from two fruit types. Explain why chamber count alone may be insufficient for classification.|1:3 1:3 2:5 2:5
homeostasis|Dry minus wet temperatures. Locate the onset of steady cooling.|0:0 1:1.6 2:2.4 3:2.6 4:2.6
blood|Four fictional antigen cards with different numbers of matching symbols. Use the classroom matching rule only.|1:4 2:2 3:2 4:1
plantwaste|Daily counts rather than cumulative totals. Which day had greatest loss?|1:2 2:3 3:7 4:5
meiosis|In this model count centromeres per cell, beginning with three homologous pairs.|0:6 1:3 2:3
transect|A line from the tree canopy towards an open patch. What else might explain the pattern?|0:15 2:28 4:43 6:62
gasratio|Use the abstract reaction 2A + B → 2C, with A in excess. The starting volume is for B.|10:20 20:40 30:60
tension|Count equal drops. How does the first addition differ from later ones?|0:28 0.5:19 1:15 2:14
capillary|Compare radius multiplied by height for clean tubes.|0.25:59 0.5:29 1:15
polymer|Look for proportionality over the range of tested loads.|10:2 20:4 30:6 40:9
variation|Bins are 10 mm wide. Estimate the modal class and total sample size.|25:2 35:6 45:11 55:8 65:3
selection|The background matches one token colour. Could random chance also affect the proportions?|0:50 1:58 2:72 3:83
response|Is there a practice effect? Explain why a single trial is unreliable.|1:21 2:18 3:22 4:15 5:16
nastic|At zero the stimulus is introduced. Estimate how long it takes the angle to halve.|0:80 1:52 2:31 3:22
sense|Check whether offset divided by distance stays approximately constant.|20:5.4 30:8 40:10.7
ear|Compare sound level differences when distance is doubled.|20:60 40:54 80:49
`;
field(
  "Biology",
  `
digestion|9I:23 10G:20|Digestion and surface area|Cuts per edge|Surface area (cm²)|Model mechanical digestion with a 4 cm paper cube. Divide each edge into equal lengths and count exposed faces after separating the pieces. Compare equal volumes of simulated food. One cut creates two sections.
respirationrate|10B:40 10G:23|Respiration and activity|Time after activity (min)|Oxygen use (L/min)|Use anonymised class data provided by a teacher. Calculate oxygen use per minute from change in recorded volume. Compare recovery with a resting baseline. No exercise or sampling is required.
fermentation|10G:23 10B:32 12G:31|Fermentation evidence|Observation time (h)|pH|Interpret an existing food-science dataset. Compare acidity trends with an unchanged reference. Discuss why pH alone does not identify the substance produced. Use data only.
kidneysection|11B:45|Kidney cross-section|Section code|Cortex thickness (mm)|Use calibrated diagrams or teacher-supplied images. Measure the cortex at three positions per section. Identify the medulla and pelvis. Compare thickness relative to organ width. No dissection is needed.
dormancy|11B:31|Dormancy and emergence|Treatment code|Emergence (%)|Use completed nursery records for treated and untreated seed batches. Calculate emergence from equal starting counts. Compare variability and note how seed age could affect results.
pedigree|12B:15 12G:18|Inheritance in a pedigree model|Generation number|Recessive phenotype (%)|Use fictional family diagrams of a model organism. Count shaded symbols in each generation and calculate the percentage. Examine whether an unshaded parent pair could carry the recessive allele.
reflex|11G:23 12B:28|Reflex and voluntary actions|Action code|Response latency (ms)|Use time-stamped classroom recordings. Measure the gap between cue and response. Compare reflex and voluntary examples. Do not induce a physical reflex.
`,
);
field(
  "Chemistry",
  `
reactivity|10C:27 10G:36|Reactivity of chemical families|Sample code|Time to endpoint (s)|Compare instructor-recorded reactions of equal amounts of selected elements under comparable conditions. Record observed changes and rank the apparent rates. Use recorded demonstrations only.
acidreaction|10G:40 10C:33|Acid and carbonate evidence|Carbonate amount (mmol)|Gas volume (mL)|Interpret supplied gas measurements with an acid in excess under common temperature and pressure. Compare gas volume per millimole. Use class records only.
gasidentity|11C:14|Gas identification from evidence|Gas sample code|Matching tests|Compare labelled instructor recordings of oxygen, nitrogen and hydrogen with anonymous test cards. Count observations consistent with each label. Use existing records only.
fractionalcrystals|11G:29 11C:16|Fractional crystallisation|Final temperature (°C)|Recovered mass (g)|Use two provided solubility curves. Estimate how much of the less soluble salt precipitates when the solution cools and whether the other salt remains dissolved.
saturation|11C:26 11G:32|Hydrocarbon saturation evidence|Model number|Multiple bonds|Compare structure cards for methane, ethene and ethyne. Count multiple bonds, record bond orders and compare with teacher-provided test observations. Use models and images only.
electrode|12C:22 12G:38|Electrode product comparison|Electrolyte sample code|Observed products|Use teacher-supplied diagrams and product records. Compare the number of distinct products, list the observed changes at each electrode and identify which variables differed. Use records only.
cooling|12C:18|Heating and cooling curves|Elapsed time (min)|Temperature (°C)|Plot a recorded cooling trace for a pure substance. Find a near-horizontal region. Identify whether energy continues to transfer while the temperature is steady.
`,
);
field(
  "Physics",
  `
volumeair|10P:18|Atmospheric support of a liquid column|Ambient pressure (kPa)|Supported height (m)|Use an ideal virtual water column with a vacuum above. Compare atmospheric pressure with ρgh for fresh water. Keep gravity at 9.81 m/s².
wavebend|10G:53 10P:37|Diffraction through a gap|Gap width (cm)|Spread angle (°)|Inspect top-view ripple tank photographs at constant wavelength. Measure the angle subtended by the emerging wavefront using a protractor. Compare narrow and wide openings.
primarycell|8I:28 12C:21|Chemical to electrical energy|Series cells|Open-circuit voltage (V)|Use a virtual stack of identical 1.2 V cells oriented the same way. Compare measured total potential differences on a classroom trainer. Identify the energy conversion.
gravitymodel|11P:43|Vertical motion and thrust|Upward force (N)|Vertical acceleration (m/s²)|Use a virtual 1 kg object in free space near the Earth. Compare an upward force with its weight. Predict the direction of acceleration below and above the balance point.
`,
);
model(
  "digestion",
  0,
  8,
  1,
  "Original area 96 cm². Equal subdivision along all three axes gives 96(n + 1).",
  (x) => 96 * (x + 1),
);
model(
  "primarycell",
  1,
  6,
  2,
  "Series voltages add for cells with matching polarity.",
  (x) => 1.2 * x,
);
model(
  "volumeair",
  60,
  105,
  100,
  "Convert kPa to Pa and divide by water density times gravity.",
  (x) => x / 9.81,
);
model(
  "gravitymodel",
  0,
  20,
  10,
  "Upwards is positive. The net force on the 1 kg model is thrust minus 9.81 N.",
  (x) => x - 9.81,
);
for (const [id, question, values] of [
  ...[examples, extra].flatMap((s) =>
    s
      .trim()
      .split("\n")
      .map((row) => row.split("|")),
  ),
  [
    "respirationrate",
    "Baseline is 0.25 L/min. When has the recorded rate nearly returned to baseline?",
    "0:1.2 1:0.85 2:0.5 3:0.31 4:0.26",
  ],
  [
    "fermentation",
    "The reference remains at pH 6.6. Compare the change in this fictional sample.",
    "0:6.6 1:6.3 2:5.8 3:5.2",
  ],
  [
    "kidneysection",
    "Section 1 is 50 mm wide, section 2 is 60 mm. Compare relative thickness.",
    "1:5 1:6 1:5 2:7 2:8 2:7",
  ],
  [
    "dormancy",
    "1 untreated, 2 treated. Compare the change in percentage points.",
    "1:30 1:40 2:65 2:70",
  ],
  [
    "pedigree",
    "Each generation has 20 symbols. What additional evidence would distinguish inheritance models?",
    "1:0 2:25 3:15",
  ],
  [
    "reflex",
    "1 reflex, 2 voluntary. Compare mean latencies.",
    "1:35 1:40 2:215 2:200",
  ],
  [
    "reactivity",
    "The endpoint and starting amounts are fixed. Which sample reached the endpoint first?",
    "1:13 2:33 3:120",
  ],
  [
    "acidreaction",
    "Estimate the volume expected for 2.5 mmol by interpolation.",
    "1:24 2:47 3:72",
  ],
  [
    "gasidentity",
    "Candidate labels 1, 2 and 3 agree with different numbers of independent clues. What extra information would resolve a tie?",
    "1:1 2:3 3:2",
  ],
  [
    "fractionalcrystals",
    "A saturated mixture at 80 °C contains 50 g of salt A and 10 g of B. B remains soluble at every temperature. How much A remains dissolved?",
    "20:32 40:20 60:9 80:0",
  ],
  [
    "saturation",
    "1 methane, 2 ethene, 3 ethyne. Why is the multiple-bond count insufficient to identify the molecule?",
    "1:0 2:1 3:1",
  ],
  [
    "electrode",
    "Samples 1 and 2 used different electrode materials. Can the product count alone identify the products?",
    "1:2 2:1 3:2",
  ],
  [
    "cooling",
    "The room is at 20 °C. Identify the approximate phase-change interval.",
    "0:80 1:70 2:60 3:60 4:60 5:54",
  ],
  [
    "wavebend",
    "The incoming wavelength is 2 cm. Compare openings relative to this length.",
    "2:112 4:62 8:28 12:19",
  ],
]) {
  experiments.find((e) => e.id === id).example = {
    question,
    rows: values.split(" ").map((pair) => {
      const [x, y] = pair.split(":").map(Number);
      return { x, y };
    }),
  };
}
for (const e of experiments) {
  e.integer =
    e.subject === "Computation" ||
    integers.has(e.id) ||
    ["digestion", "primarycell"].includes(e.id);
  if (e.id === "saturation") e.category = true;
}

// Focused investigations from the practical-action review. Example observations
// are illustrative, with the same source separation as all other notebooks.
function activity(subject, lines) {
  for (const row of lines.trim().split("\n")) {
    const [id, refs, title, x, y, method, question, values] = row.split("|");
    field(subject, [id, refs, title, x, y, method].join("|"));
    const e = experiments.at(-1);
    e.example = {
      question,
      rows: values.split(" ").map((item) => {
        const [x, y] = item.split(":").map(Number);
        return { x, y };
      }),
    };
  }
}
activity(
  "Physics",
  `
direction|7I:33|Direction of a freely suspended magnet|Starting bearing (°)|Final bearing (°)|Suspend a marked classroom bar magnet horizontally in a paper cradle, away from metal. Vary its starting direction. Read the marked end against a fixed compass rose after it settles.|The scale is fixed relative to the room. What direction does the marked end favour?|20:73 90:72 180:74 240:73
materials|7I:33|Magnetic and non-magnetic materials|Material code|Samples attracted (%)|On a tray compare equal numbers of clean steel, aluminium, wood and plastic pieces using the same classroom magnet at a fixed gap. Record case codes and count the fraction attracted.|1 steel, 2 aluminium, 3 wood, 4 plastic. Are all metals magnetic?|1:100 2:0 3:0 4:0
area|7I:17|Measuring irregular area|Grid spacing (mm)|Estimated area (cm²)|Trace the same irregular paper shape on grids of different spacing. Count whole squares and estimate partial ones. Multiply by each square’s area, then convert mm² to cm².|Compare the spread of estimates as the grid becomes finer.|10:34 10:37 5:35 5:36 2:35.4 2:35.5
virtualmirror|9I:31|Image position in a convex mirror|Object distance (cm)|Virtual image distance (cm)|Use a scaled ray tracing sheet with a convex mirror. Draw rays parallel to the axis and toward the focal point. Extend reflected rays behind the mirror. Measure the unsigned distance from the pole to the intersection.|For a 10 cm focal length magnitude, compare the virtual image position with the focus. Does it ever pass the focus?|5:3.33 10:5 20:6.67 40:8
waveparts|9I:33|Wave amplitude and wavelength|Drive amplitude (cm)|Crest spacing (cm)|Trace classroom wave video frames against a grid. Vary the source amplitude at fixed frequency and tension. Measure displacement from the rest line, then divide the distance across four crest intervals by four.|What evidence would show that amplitude and wavelength are different quantities?|1:19.9 2:20 3:19.8 4:20.1
corner|10G:52 9I:33|Sound around a corner|Frequency (Hz)|Sound level relative to direct path (dB)|Use matched classroom recordings with a barrier and a direct path. Subtract the direct-path meter reading from the one behind the barrier at each tone. Keep the source and receiver positions fixed.|For which frequencies is attenuation smallest? Relate this to wavelength and diffraction.|250:-3 500:-5 1000:-9 2000:-15
demagnetise|10G:54 11P:35|Comparing magnetic retention|Treatment code|Clips lifted after treatment|Read paired observations from a teacher demonstration of magnetising and demagnetising different samples. Measure clip count before and after the field is removed and after demagnetisation. Use separate series for iron and steel.|1 field present, 2 field removed, 3 after demagnetisation. Compare the second values for each material.|1:12 2:1 3:0
conductor|10G:57 12P:34|Motion of a conductor in a magnetic field|Motion angle (°)|Signed meter deflection (divisions)|Observe a demonstration of a straight wire connected to a sensitive meter and moving between magnetic poles. Compare a stationary control, parallel movement and opposite transverse passes at equal speed. Record the direction of the reading.|Which motion gives no sustained reading? Compare the two transverse passes.|-90:-8 0:0 45:5.7 90:8
`,
);
activity(
  "Chemistry",
  `
gasfront|8I:15 11C:18|Diffusion in a gas|Elapsed time (s)|Mean squared displacement (cm²)|Use a recorded particle animation in a still gas. Track identical labelled particles along one axis. Square each change in position from the initial frame and average at a series of times. Compare against a liquid animation on the same scales.|Does doubling time double the typical distance or the mean squared distance?|0:0 5:2 10:4.1 20:8.2 40:15.9
kinetic|8I:15|Particles in solids, liquids and gases|State code|Tracked neighbours retained (%)|Watch three equal-duration particle animations. Mark the five closest neighbours of one particle in each starting frame. Count the same neighbours still nearby at the end. Compare with particle spacing.|1 solid, 2 liquid, 3 gas. Does a particle in a solid have to be stationary to keep its neighbours?|1:100 2:40 3:0
chemicalchange|8I:15|Evidence for a chemical change|Sample code|New gas volume (mL)|Compare supplied observations of melting ice, dissolving sugar, and an effervescent tablet in water. Record gas evolution and whether the original material is recoverable. Explain why bubbles alone are inconclusive.|1 ice, 2 sugar, 3 tablet. What further evidence would distinguish a new gas from released air?|1:0 2:0 3:36
soften|9I:17|Softening hard water|Treatment code|Drops to persistent lather|Use teacher-supplied readings for untreated water, water previously boiled and cooled, and softened water. Compare equal volumes and equal agitation. Repeat with a second water source as a new series.|1 untreated, 2 previously boiled, 3 softened. Could the sample contain more than one type of hardness?|1:20 2:13 3:5
electron|9I:13 10C:19 10G:32|Electron shells of the first twenty elements|Atomic number|Outermost electrons|Use counters to represent electrons of each neutral atom on a shell diagram. Check the first twenty arrangements against a classroom periodic table. Compare the outer shell counts across period boundaries.|Which pair of these atoms has similar outer-shell occupancy?|3:1 9:7 10:8 11:1 12:2
bondmodel|10C:25 10G:37|Shared and transferred electrons|Molecule code|Shared electron pairs|Make dot-and-cross diagrams using coloured counters for hydrogen, oxygen, nitrogen and sodium chloride. Count shared pairs in the indicated molecules. Discuss why an ionic lattice requires a different representation.|Codes follow the order in the method. How does the fourth structure differ from the others?|1:1 2:2 3:3 4:0
periodoxide|10C:28|Period three oxides|Atomic number|Reference pH|Interpret teacher-supplied evidence about selected period three oxides and their behaviour in water. Compare pH values at a standard dilution. Explain why an insoluble oxide cannot be classified by pH alone.|The readings represent three different oxides. Locate the change in behaviour from basic to acidic.|11:13 12:10 16:3
halogen|10C:27|Chlorine properties from recorded evidence|Record code|Colour intensity remaining (%)|Compare annotated classroom images of dry and damp indicator material in a recorded bleaching demonstration with an untreated reference. Record hue as well as intensity. Use supplied evidence only. Do not make or handle chlorine.|1 untreated, 2 dry indicator, 3 damp indicator. What does the dry comparison show?|1:100 2:97 3:6
dissociation|10C:33|Dissociation of acids and bases|Sample code|Ionised fraction (%)|From equal-sized particle diagrams count ionised units and divide by total starting formula units. Use paired diagrams for strong and weak examples at a common concentration. Compare with a conductivity table.|1 and 2 represent acids, 3 and 4 bases. Can the fraction ionised distinguish an acid from a base?|1:100 2:4 3:100 4:3
oxidebase|10C:33|Acids with metal oxides and hydroxides|Base amount (mmol)|Acid consumed (mmol)|Use supplied neutralisation records. Match reagents with their balanced equations and compare acid consumption for equal amounts of a metal oxide and a hydroxide. Record excess solid in notes.|This example uses a dibasic oxide and monoprotic acid. What ratio is supported by the readings?|1:2 2:4 3:6
saltclass|10C:35 11G:28|Classifying salt solubility|Salt code|Mass dissolved (g)|Use reference data for equal portions in 100 g of water at one temperature. Subtract the dry undissolved fraction from the initial mass. Classify samples and note why complete dissolution gives only a lower bound on solubility.|Each portion started at 5 g. Which values require larger samples to find a saturation point?|1:5 2:0.01 3:5 4:1.8
`,
);
activity(
  "Biology",
  `
skin|7I:27|Structures on the skin surface|Image code|Visible hairs per cm²|Compare calibrated anonymous images of skin from different body regions with a hand lens. Count visible hairs in equal areas. Note pores and surface ridges. Use a skin section diagram to relate visible structures to the layers below.|The two regions are coded 1 and 2. How might image resolution affect the counts?|1:8 1:11 2:0 2:0
sugar|10G:30 10B:23|Interpreting reducing sugar tests|Food code|Reference colour grade|Read teacher-supplied photographs against a common reference card, including a blank and a positive control. Record the closest colour grade and any ambiguity. Do not interpret the grades as exact concentrations.|0 is the blank, 1 the positive control and 2 and 3 are unknowns. Which unknown shows the stronger response?|0:0 1:4 2:1 3:3
mouldrecord|10G:27|Interpreting a food spoilage image|Image code|Marked area (%)|Use only existing annotated textbook illustrations. Overlay an equal grid and count the squares marked as affected. Compare classifications of the same image by different observers. Do not collect, open or grow specimens.|Two observers scored each illustration. Which image caused the most disagreement?|1:12 1:14 2:33 2:39 3:51 3:52
transport|10G:21 10B:28|Adhesion and cohesion in water transport|Surface code|Droplet spread (mm)|Use equal drops of water on clean glass and waxed paper. Measure the footprint over a grid and observe edge curvature. Relate surface attraction and cohesion to a water column in plant vessels.|1 glass, 2 waxed surface. Which surface has a greater tendency to be wetted?|1:9 1:8 2:4 2:5
`,
);

activity(
  "Physics",
  `
twosupports|10P:27|Reactions at two supports|Load position (cm)|Right support force (N)|Use a horizontal 1 m rule resting on two tared force sensors at its ends. Place one 2 N load at several positions. Record the left reading in notes. Test the sum of the reactions and the moment about each end.|Does each support take half the load at every position?|0:0 25:0.5 50:1 75:1.5 100:2
components|10P:27|Resolving a force|Direction above horizontal (°)|Vertical component (N)|Use a force diagram with a 5 N arrow and a fixed scale. Construct the horizontal and vertical projections. Measure them and check their vector sum at multiple angles.|At which angle does the vertical component equal the horizontal one?|0:0 30:2.5 45:3.54 60:4.33 90:5
mechanical|10P:20|Elastic and permanent deformation|Maximum extension (mm)|Residual extension (mm)|Compare recorded load and unload lengths of metal and elastic specimens. For each cycle subtract the original length after unloading. Identify the onset of permanent deformation without taking a specimen to failure.|Which trial first gives evidence of a permanent change?|1:0 2:0 3:0.1 4:0.8 5:1.7
machine|10P:32|Making a working lever|Effort arm (cm)|Effort (N)|Balance a ruler across a stable rounded support on the desk. Use identical small blocks as loads. Set a fixed 1 N load 5 cm from the pivot. Read the balancing effort at different distances, correcting for the ruler’s own moment.|How does doubling the effort arm change the required force?|5:1 10:0.5 15:0.33 20:0.25
elasticenergy|10P:30|Elastic potential energy|Spring extension (m)|Stored energy (J)|From a measured force versus extension graph find the area under the line from zero to each extension. Keep within the linear range. Compare stored energy with the square of extension.|A spring has stiffness 50 N/m. Compare the areas for 2 cm and 4 cm.|0.02:0.01 0.04:0.04 0.06:0.09
interference|10P:37|Wave interference|Path difference (wavelengths)|Resultant amplitude (cm)|Overlay two equal 1 cm sinusoidal traces on squared paper. Shift one by a measured fraction of a wavelength. Add corresponding displacements and measure the new amplitude.|Locate constructive and destructive interference.|0:2 0.25:1.41 0.5:0 0.75:1.41 1:2
detector|10P:41|Comparing radiation detector records|Record code|Tracks observed|Examine supplied classroom images of detector traces with equal exposure periods. Count distinct tracks and note width and curvature. Compare with a background image. No physical source is needed.|1 background, 2 sample A, 3 sample B. What cannot be identified by the counts alone?|1:2 2:9 3:17
electroshape|10P:46|Surface charge and shape|Probe location code|Leaf angle (°)|Compare recorded electroscope readings taken from a charged metal model with differently curved ends. Hold initial charge and sampling conditions fixed. Record whether each location is flat, rounded or pointed.|1 flat, 2 rounded, 3 pointed. What does the ordering suggest about charge density?|1:5 2:13 3:32
resistorcode|10P:48|Resistance by colour bands and meter|Nominal resistance (Ω)|Measured resistance (Ω)|Use a colour chart to decode two significant bands, multiplier and tolerance on loose resistors. Check each with a meter off circuit. Compare percentage error with the tolerance band.|All examples have a 5 percent tolerance. Which measured value falls outside it?|100:98 220:225 470:500 1000:987
iv|10P:49|Ohmic and non-ohmic behaviour|Voltage (V)|Current (mA)|Compare a rated lamp and a fixed resistor using saved current-limited trainer readings as separate series. Calculate resistance at each setting and inspect the shape of the plot.|This series is a lamp. Would one constant resistance describe all four settings?|0.5:35 1:54 1.5:67 2:77
crosssection|10P:49 12G:45|Resistance and cross-sectional area|Area (mm²)|Resistance (Ω)|Use unpowered resistance board readings for equal lengths of the same metal at fixed temperature. Correct for lead resistance and compare resistance multiplied by area.|Explain the expected effect of doubling diameter rather than area.|0.1:10 0.2:5 0.4:2.5
sky|10P:59|Apparent motion of the Moon|Elapsed time (h)|Altitude above horizon (°)|Use dated night-sky images from a fixed location with a calibrated angular scale. Follow the same object at equal times. Record compass direction separately. Never look at the Sun through optics.|Estimate the change per hour and decide whether it stays constant.|0:21 1:33 2:43 3:50
flowtype|11P:12|Streamline and turbulent flow|Flow rate (mL/s)|Tracer spread (mm)|Inspect supplied tracer images at the same downstream mark in a transparent flow channel. Compare smooth paths with irregular mixing. Hold channel geometry fixed.|Which interval shows the greatest increase in mixing?|5:1 10:2 15:3 20:14 25:21
dimensions|11P:19|Testing a formula with units|Scale factor|Predicted speed ratio|Use the same timed cart run expressed in metres and centimetres. Calculate speed in each system and convert the result back. Compare with an incorrect distance squared divided by time formula.|The example ratios are before conversion. Which expression should scale linearly with the length conversion factor?|1:1 10:10 100:100
photon|11P:27 12G:51|Photon energy across the spectrum|Frequency (THz)|Photon energy (eV)|Use spectral tables for a range of frequencies. Multiply the frequency in hertz by Planck’s constant in eV seconds. Compare results with the wavelength ordering. Use only numerical data.|Estimate the slope from these rounded pairs.|100:0.414 400:1.654 600:2.481 800:3.309
stored|11P:33|Energy stored in a capacitor|Voltage (V)|Stored energy (µJ)|Use a virtual 10 µF capacitor. Calculate half the product of capacitance and voltage squared. Compare this with the area under the voltage versus charge graph. Use records or a model only.|When voltage doubles, how many times greater is the energy?|1:5 2:20 3:45 4:80
oersted|11P:35|Magnetic effect of a current|Current (A)|Compass deflection (°)|Use a recorded compass demonstration near a straight conductor. Measure deflection from its zero-current bearing. Reverse the current sign and compare the direction at a fixed separation.|What symmetry is visible about zero current?|-0.4:-30 -0.2:-16 0:0 0.2:16 0.4:30
distantlens|11G:36 12P:27|Distant-object focal length|Target distance (m)|Screen distance (cm)|Project a distant illuminated building or classroom target on a white screen with a convex lens. Keep the lens pointed away from the Sun. Find the sharpest image and compare its distance with the lens formula estimate.|Does the screen distance approach a constant value for distant objects?|1:11.11 2:10.53 5:10.2 10:10.1
ballooncar|11G:40|Balloon car motion from video|Time after release (s)|Car displacement (cm)|Use a scaled classroom recording of a balloon car. Read displacement from the starting mark in successive frames. Identify the opposite directions of airflow and motion. Compare with a coasting cart.|How do successive displacements show the change in speed?|0:0 0.2:4 0.4:15 0.6:30 0.8:45
radius|11G:41 12P:16|Circular force and radius|Radius (m)|Radial force (N)|From a virtual rotation table, hold mass at 0.2 kg and tangential speed at 2 m/s. Vary the radius and compare force times radius. Distinguish fixed angular speed from fixed tangential speed.|Would holding angular speed fixed give the same trend?|0.2:4 0.4:2 0.8:1
`,
);
activity(
  "Biology",
  `
kingdoms|11B:12|Classifying organisms from images|Image group code|Correct classifications (%)|Sort labelled reference drawings by cell type, organisation and feeding mode. Cover labels before sorting a second set. Use an answer key to score correct classifications per group.|All three groups have ten images each. Identify which feature caused the most uncertainty from your notes.|1:90 2:80 3:60
monocots|11B:19|Monocot and dicot comparisons|Plant code|Flower parts per whorl|Study flower and leaf photographs alongside seed and stem sections for the same plants. Count floral parts and note venation and vascular bundle arrangement. Compare multiple traits before classifying.|Which samples show multiples of three? Why is this insufficient as the only criterion?|1:3 2:5 3:6 4:4
dispersion|11B:16|Population dispersion|Quadrat number|Individuals counted|Place paper counters in equal grid squares as a population model. Compare random and clustered arrangements in separate series. Find the ratio of count variance across quadrats to the mean count.|These are counts in six equal quadrats. Would an evenly spaced population give the same spread?|1:0 2:1 3:11 4:0 5:10 6:2
growthzone|11B:30|Locating the growth zone|Distance from root tip (mm)|Mark separation change (mm)|Compare two calibrated images of the same marked root taken at different times. Subtract the initial spacing for each pair of marks from the later spacing. Find where elongation is greatest.|Which region changed the most?|1:0.2 2:1.1 3:2.4 4:1.2 5:0.3
rooting|11B:31|Root emergence in nursery records|Trial group code|Cuttings with visible roots (%)|Compare completed nursery records for equivalent batches of cuttings. Calculate the proportion showing roots on the same observation date. Check whether species, age and storage differed.|1 comparison group, 2 treatment group. How large is the difference between mean percentages?|1:45 1:50 2:65 2:70
reproduction|11B:38 7I:25 11G:18|Comparative reproductive anatomy|Diagram code|Correctly traced structures|Use labelled textbook diagrams of mammalian reproductive systems. Trace structures on corresponding unlabelled outlines, then score against the key. Compare the diagrams with an external fertilisation life-cycle chart.|Each outline has eight landmarks. Which structures were easiest to confuse?|1:6 1:7 2:5 2:6
photoperiod|11G:20|Flowering and day length|Daylight (hours)|Flowering plants (%)|Use a completed classroom plant study with matched species, temperature and observation date. Divide flowering plant count by total plants. Compare two species in separate series.|Which interval shows the greatest change in flowering?|8:10 10:15 12:35 14:80 16:90
neuron|11G:22 12B:28|Nerve impulse transmission|Path length (m)|Conduction time (ms)|Read paired traces from an educational nerve model at known separations. Subtract time stamps to find travel time. Compare slope with a second model containing a fixed relay delay.|Estimate the model speed after converting milliseconds to seconds.|0.1:2 0.2:4 0.4:8
`,
);
activity(
  "Chemistry",
  `
dilution|11C:11 11G:30|Dilution and standard solutions|Final volume (mL)|Concentration (mol/L)|Use a coloured-water analogy with a constant starting portion. Compare colour intensity against a reference chart. For the numerical model use 25 mL at 0.2 mol/L. Check whether concentration times volume stays constant.|What final volume gives one quarter of the starting concentration?|25:0.2 50:0.1 100:0.05 200:0.025
mgo|11C:11|Empirical formula of magnesium oxide|Mass of magnesium (g)|Oxygen mass gained (g)|Read paired masses from a recorded demonstration. Subtract the starting metal mass from the oxide mass. Divide masses by 24.3 and 16 respectively, then reduce the mole ratio. No ignition is needed.|What is the simplest formula supported by both measurements?|0.243:0.16 0.486:0.32 0.729:0.48
flame|11C:17 11G:28|Flame-test evidence|Sample code|Dominant wavelength (nm)|Use calibrated spectrum images from an instructor’s recorded demonstration. Locate a prominent line for each unknown and compare with labelled reference spectra. Use multiple lines to confirm the match. No physical flame is used.|Compare with reference lines near 589 nm for sodium and 671 nm for lithium. Which sample remains unassigned?|1:589 2:671 3:554
reversible|11C:21|Reversible and irreversible changes|Cycle number|Initial signal restored (%)|Use supplied images of a reversible colour change and an irreversible comparison. Compare signal before and after a complete cycle at the same temperature. Distinguish recovery from a change in speed.|Which additional control would rule out instrumental drift?|1:99 2:98 3:98
yield|11C:22|Equilibrium and pressure|Relative pressure|Product at equilibrium (%)|Use a virtual equilibrium table for a gas reaction with fewer molecules on the product side. Compare equilibrium product fraction at fixed temperature. Hold total starting composition constant.|Does increasing pressure change the equilibrium fraction by equal steps?|1:21 2:34 4:49 8:63
hydrocarbon|11C:26 11G:32|Physical properties of hydrocarbons|Carbon count|Boiling point (°C)|Read a reference table for straight-chain alkanes at common pressure. Compare boiling points with chain length. Use supplied diagrams to compare isomers without handling fuels.|Which examples would be gases at 20 °C and the given pressure?|1:-161.5 2:-88.6 3:-42.1 4:-0.5 5:36.1
`,
);

activity(
  "Biology",
  `
collection|10B:17|Choosing specimen collection equipment|Tool code|Objects transferred safely (%)|Compare a soft brush, blunt forceps and spoon on equal sets of paper shapes standing in for fragile specimens. Record damage and time. Match the tool to a diagram of field equipment. Leave living organisms undisturbed.|Codes follow the listed order. Which tool would you select for the paper shapes and why might this fail with a live specimen?|1:80 1:90 2:60 2:70 3:75 3:80
slide|8I:21 10B:20|Temporary slide quality|Slide code|Unobscured area (%)|With a classroom microscope observe teacher-prepared temporary and permanent slides of familiar plant tissue. Score a ten-square overlay for unobstructed areas and sketch the view. Identify overlap and bubbles. Compare at equal power.|1 temporary slide, 2 permanent reference. How does clarity affect the count of visible cells?|1:60 1:70 2:90 2:100
catalase|10B:23|Enzyme evidence in tissues|Image code|Visible response height (mm)|Read an archived, annotated catalase demonstration with a blank and two unknown tissue images. Use the reference scale to measure the recorded response. Consider whether the photograph alone proves the identity of the enzyme. Use records only.|1 blank, 2 and 3 tissue images. Compare each result with the blank and note the limitations of height as evidence.|1:0 2:12 3:5
foodlabels|10B:24|Comparing nutrient labels|Product code|Sugar per 100 g (g)|Choose three packaged food labels. Convert the reported sugar per serving to a common 100 g basis. Record serving size and compare rankings before and after conversion.|Which code has the most sugar per equal mass? How might serving size change the ranking?|1:4.5 2:12 3:9
insect|10B:35|Insect feeding structures|Specimen image code|Mouthpart length (mm)|Examine scaled photographs of an insect with chewing mouthparts and one with a feeding tube. Measure each structure from the scale. Sketch differences and relate shape to feeding method. Use images only.|1 chewing, 2 feeding tube. How would you adjust for body size?|1:2 1:3 2:14 2:11
gasexchange|10B:41 11G:15|Fish gills, insect spiracles and lungs|Diagram code|Exchange structures in field|Use labelled images of gill lamellae, tracheal branches and alveoli. Trace the path of gases and count repeating structures within matched areas. Record the scale. Discuss why counts alone cannot rank efficiency.|1 gill, 2 tracheal network, 3 lung. What additional measurements would estimate surface area?|1:14 2:7 3:12
seedtraits|12B:14 12G:17|Seed and flower variation|Seed type code|Length (mm)|Measure scale photographs of seeds from two varieties. Record length and note categorical features such as colour. Compare within-variety and between-variety variation. Avoid attributing differences solely to inheritance.|Are the ranges for the two types distinct?|1:7 1:9 1:8 2:9 2:11 2:10
cross|12B:13 12G:18|Test crosses using counters|Number of simulated offspring|Recessive outcomes (%)|Use shuffled allele cards to model a heterozygote crossed with a homozygous recessive. Draw one allele per parent, replace and reshuffle. Compare with a second cross with two heterozygous parents.|Does this series support an expectation of one half or one quarter recessive offspring?|10:60 20:45 100:51 200:49
fossil|12B:18|Evidence for common ancestry|Limb diagram code|Corresponding bones|Compare labelled diagrams of forelimbs used for flight, swimming and walking. Mark homologous elements by relative position. Count matches against a reference limb. Distinguish correspondence from similarity of function.|Each drawing contains six reference regions. Which differences might reflect adaptations?|1:6 2:5 3:6
supportclimb|12B:25|Support adaptations in climbing plants|Plant code|Points of attachment per metre|Compare photographs of equal stem lengths on supports. Count tendril, hook or twining contacts and draw their shape. Compare how the stem stays upright without manipulating the plants.|1 tendrils, 2 twining. Why might more contacts fail to imply a stronger grip?|1:6 1:7 2:4 2:5
gravityplant|12B:22 11G:20|Root response to gravity|Elapsed time (h)|Root angle below horizontal (°)|Trace root tips in an existing time series after a change in orientation. Compare with an unchanged control at the same light level. Measure from the original horizontal reference.|Which direction did the root bend and how does this differ from a shoot?|0:0 4:18 8:46 12:72
membranepotential|12B:29 11G:22|Nerve membrane polarity|Time (ms)|Model membrane potential (mV)|Read a simulated nerve impulse graph with a fixed exterior reference. Locate the resting region, polarity reversal and return to baseline. Compare the duration of each phase.|Identify the interval where polarity reverses and the lowest point after the peak.|0:-70 1:-55 2:30 3:-30 4:-80 6:-70
locomotion|12B:33|Locomotion in water and air|Elapsed time (s)|Complete movement cycles|Use wildlife video of a finned fish and flying bird. Count tail or wing cycles over equal time windows. Compare frequencies and note turns about the three axes. Use separate series for each animal.|How many cycles per second are shown for this fish?|1:3 2:6 3:9 4:13
bones|12B:34 12G:22|Comparing joint movement|Joint code|Angular range (°)|Make hinged paper strips and compare with a ball joint model. Use a protractor to measure motion in two planes as separate series. Match each to skeleton diagrams and identify opposing muscle actions.|1 hinge model, 2 ball joint model. Why does a one-plane angle alone give an incomplete comparison?|1:120 2:95
habitat|12G:12 11B:15|Human activity and habitat cover|Distance from path (m)|Bare ground (%)|In a permitted area or from dated grid photographs, sample several fixed-size plots at increasing distances from a path. Count bare ground squares without disturbing organisms. Note slope, shade and moisture.|Which alternative explanation should be controlled before attributing this trend to trampling?|0:89 1:48 2:23 4:12
`,
);
activity(
  "Chemistry",
  `
carbonoxide|12G:28 12C:14|Carbon dioxide properties|Record code|Reference pH|Compare an untreated water reference with archived observations of water exposed to carbon dioxide and a later reading after release. Match each to the labelled teacher demonstration. Use supplied data only.|1 reference, 2 exposed water, 3 later reading. Which observations support reversible change?|1:7 2:4.5 3:6
voltaic|12C:21|Virtual voltaic cell|Cathode potential (V)|Cell EMF (V)|Arrange electrode cards into two half-cells joined by a model salt bridge. Hold the model anode at −0.76 V. Change the cathode, calculate potential difference and trace the direction of electron movement on a diagram.|What would happen to the sign of each reading if meter connections were reversed?|-0.44:0.32 0:0.76 0.34:1.1
plating|12C:22 12G:38|Electroplating mass balance|Cathode mass gain (g)|Anode mass loss (g)|Use paired electrode weights from an existing plating demonstration. Calculate changes separately and compare transfer efficiency for equal charge. Record visible surface quality from teacher photographs. Use data only.|Is the magnitude of the loss always equal to the gain? Suggest a measurement limitation.|0.12:0.13 0.24:0.25 0.36:0.38
preferential|12G:38 12C:22|Preferential discharge evidence|Record code|Predicted products confirmed|Compare supplied outcomes with predictions for fictional electrolyte cases. Vary only the electrode type or relative ion concentration per comparison. Record the matching products at both electrodes. No physical cell is required.|Each record has two predicted products. Which prediction needs revision?|1:2 2:1 3:2
polychain|12C:35 12G:36|Monomers in a polymer chain|Chain mass (u)|Repeat units|Join paper units to model an addition polymer with repeat mass 28 u. Divide approximate chain mass by repeat mass, neglecting end groups. Compare with counted units.|Why might a measured polymer mass give a non-integer result?|140:5 280:10 560:20
recycle|12G:37|Polymer waste audit|Collection day|Recyclable mass (%)|Use a recorded school waste inventory or clean packaging labels. Compare classified mass with total mass using locally accepted collection categories. Record uncertain identifications. Do not handle refuse.|Would a change in percentage necessarily mean less waste was produced?|1:42 2:58 3:51
organicacid|12C:31 12G:32|Properties of alkanoic acids|Acid concentration (mol/L)|pH|Analyse recorded measurements for ethanoic acid and a strong reference acid in different series. Compare pH at equal concentrations. Identify the carboxyl group on molecular diagrams and interpret a supplied neutralisation record.|How does pH respond when concentration rises tenfold?|0.001:3.9 0.01:3.4 0.1:2.9
esterdata|12G:31 12C:31|Physical properties of esters|Carbon count|Water solubility (g/L)|Compare reference tables for a related series of esters at the same temperature. Use model structures to identify the ester linkage. Compare with the corresponding acid and alcohol. No handling or smelling is involved.|Does adding carbon atoms increase or decrease water solubility in this illustrative series?|4:80 5:20 6:6
alcoholchange|12C:29 12G:31|Alkanol reaction evidence|Reaction record code|Oxygen atoms per product molecule|Use supplied structural diagrams of a two-carbon primary alcohol, its aldehyde and its acid. Reconstruct the transformations with atom counters. Compare these records with a labelled fermentation flow diagram. Use records only.|1 alcohol, 2 aldehyde, 3 acid. Does counting oxygen alone distinguish every structure?|1:1 2:1 3:2
`,
);
activity(
  "Physics",
  `
relative|12P:20|Relative density by weighing|Weight in air (N)|Apparent weight in water (N)|Read a spring balance for solid samples of one material in air and fully submerged without contact with the vessel. Divide weight in air by loss of weight in water. Compare the ratios.|What density relative to water do the pairs imply?|3:2 6:4 9:6
heatmetal|12P:23|Comparing specific heat capacities|Material code|Temperature rise (°C)|Use a teacher calorimetry table for equal 100 g samples receiving 900 J each. Estimate heat capacity and specific heat capacity separately. Compare with a water reference. Do not heat the samples yourself.|Which material has the largest specific heat and what assumption does this calculation make?|1:10 2:20 3:23.4
altitude|12P:24|Atmospheric pressure and boiling point|Pressure (kPa)|Boiling point (°C)|Use pressure and boiling point records from different elevations for pure water. Compare with a reference at 101.3 kPa. Separate effects of altitude from those of dissolved substances.|Which pressure would you expect at a higher altitude?|80:93.5 90:96.7 101.3:100
intensity|12P:30|Light intensity and photocurrent|Relative intensity (%)|Photocurrent (µA)|Use virtual photocell readings at a fixed frequency above threshold. Compare current at several intensities, then check stopping voltage in a separate series. Distinguish emitted electron count from energy per electron.|What would the current be below threshold even at maximum intensity?|0:0 25:1.2 50:2.4 75:3.6 100:4.8
cost|12P:38 12G:47|Electricity consumption and cost|Energy used (kWh)|Illustrative cost (KSh)|Use an example bill with a fictional flat rate of KSh 20 per kWh and KSh 50 fixed charge. Compare total charges across meter differences. Do not use this example as a current tariff.|What cost would be avoided by saving 5 kWh?|0:50 5:150 10:250 20:450
inductor|12P:35|Self-induction in a coil|Current slope (A/s)|Induced voltage (V)|Use virtual traces of current in a 0.1 H coil. Measure change per second and compare the sign of voltage during rising, constant and falling current. Compare this with mutual induction between two coils.|Which sign expresses opposition to the change in current?|-10:1 -5:0.5 0:0 5:-0.5 10:-1
`,
);

experiments.sort(
  (a, b) => (parseInt(a.refs[0]) || 13) - (parseInt(b.refs[0]) || 13),
);

// Optional reduction of paired instrument readings before a trial is recorded.
export const reductions = {};
function reduce(ids, labels, rule, calculate, valid = () => true, axis = "y") {
  for (const id of ids.split(" "))
    reductions[id] = { labels, rule, calculate, valid, axis };
}
const difference = (a, b) => b - a;
const increasing = (a, b) => a >= 0 && b >= a;
const ratio = (a, b) => a / b;
const positiveDivisor = (a, b) => a >= 0 && b > 0;
reduce(
  "density",
  ["Initial water level (mL)", "Final water level (mL)"],
  "Displacement = final level − initial level",
  difference,
  (a, b) => a >= 0 && b > a,
  "x",
);
reduce(
  "spring",
  ["Unloaded length (cm)", "Loaded length (cm)"],
  "Extension = loaded length − unloaded length",
  difference,
  increasing,
);
reduce(
  "pendulum",
  ["Elapsed time (s)", "Full swings"],
  "Period = time ÷ complete swings",
  ratio,
  (a, b) => a > 0 && b >= 1 && Number.isInteger(b),
);
reduce(
  "friction",
  ["Block mass (g)", "Added mass (g)"],
  "Normal force on a level surface = total mass in kg × 9.81",
  (a, b) => (a + b) * 0.00981,
  (a, b) => a > 0 && b >= 0,
  "x",
);
reduce(
  "power",
  ["Load (N)", "Lift height (m)"],
  "Power = load × height ÷ time",
  (a, b, x) => (a * b) / x,
  (a, b, x) => a > 0 && b > 0 && x > 0,
);
reduce(
  "buoyancy",
  ["Weight in air (N)", "Apparent weight (N)"],
  "Upthrust = weight in air − apparent weight",
  (a, b) => a - b,
  (a, b) => a >= b && b >= 0,
);
reduce(
  "ohm",
  ["Shunt voltage (mV)", "Shunt resistance (Ω)"],
  "For a trainer with a calibrated shunt, current in mA = millivolts ÷ ohms",
  ratio,
  (a, b) => b > 0,
);
reduce(
  "wire",
  ["Lead resistance (Ω)", "Resistance including leads (Ω)"],
  "Corrected resistance = total − leads",
  difference,
  increasing,
);
reduce(
  "dynamics",
  ["Velocity change (m/s)", "Elapsed time (s)"],
  "Mean acceleration = change in velocity ÷ time",
  ratio,
  (a, b) => b > 0,
);
reduce(
  "heat climate dissolve expansionwater",
  ["Initial reading", "Final reading"],
  "Change = final − initial, using the displayed output unit",
  difference,
);
reduce(
  "osmosis",
  ["Initial mass (g)", "Final mass (g)"],
  "Mass change (%) = 100 × (final − initial) ÷ initial",
  (a, b) => (100 * (b - a)) / a,
  (a, b) => a > 0 && b >= 0,
);
reduce(
  "circulation",
  ["Collected volume (mL)", "Collection time (s)"],
  "Flow per minute = 60 × volume ÷ seconds",
  (a, b) => (60 * a) / b,
  positiveDivisor,
);
reduce(
  "transpiration",
  ["Mass loss after blank correction (g)", "Elapsed time (hours)"],
  "Hourly loss = corrected mass loss ÷ hours",
  ratio,
  (a, b) => b > 0,
);
reduce(
  "germination mitosis cells starch chlorophyll co2plant rust transect selection traits dormancy pedigree taxis",
  ["Positive count", "Total inspected"],
  "Percentage = 100 × positive count ÷ total",
  (a, b) => (100 * a) / b,
  (a, b) =>
    Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b > 0 && a <= b,
);
reduce(
  "gasesplant quadrat",
  ["Count", "Sampled area in the displayed area unit"],
  "Density = count ÷ area",
  ratio,
  (a, b) => positiveDivisor(a, b) && Number.isInteger(a),
);
reduce(
  "scale",
  ["Eyepiece power", "Objective power"],
  "Magnification = eyepiece × objective",
  (a, b) => a * b,
  (a, b) => a > 0 && b > 0,
  "x",
);
reduce(
  "titration redox",
  ["Initial burette (mL)", "Final burette (mL)"],
  "Titre = final reading − initial reading",
  difference,
  increasing,
);
reduce(
  "saltwater precipitate filter decompose volume",
  ["Empty container or paper (g)", "Combined mass (g)"],
  "Sample mass = combined mass − tare",
  difference,
  increasing,
);
reduce(
  "moisture membrane",
  ["Starting mass (g)", "Final mass (g)"],
  "Mass change = final − starting",
  difference,
  (a, b) => a > 0 && b >= 0,
);
reduce(
  "electrolysis",
  ["Current (A)", "Duration (s)"],
  "Charge = current × time",
  (a, b) => a * b,
  (a, b) => a >= 0 && b > 0,
  "x",
);
reduce(
  "solubility",
  ["Dissolved mass at saturation (g)", "Water mass (g)"],
  "Solubility = 100 × dissolved mass ÷ water mass",
  (a, b) => (100 * a) / b,
  positiveDivisor,
);
reduce(
  "enthalpy",
  ["Solution mass (g)", "Temperature rise (°C)"],
  "Heat transferred in kJ ≈ mass × 4.18 × rise ÷ 1000",
  (a, b) => (a * 4.18 * b) / 1000,
  (a, b) => a > 0,
);
reduce(
  "half",
  ["Gross counts per minute", "Background counts per minute"],
  "Net rate = gross − background",
  (a, b) => a - b,
  (a, b) => a >= 0 && b >= 0,
);

// Group by the activity actually described, independent of subject and grade.
const practicalIds = new Set(
  `
density length volume circuit magnet poles saltwater filter chromatography plantph
massweight sieve magsep settle direction materials area cells scale osmosis diffusion phase
change conversion solid waterpressure solar slide leaf pollination metals hardness mirror
convex sound collection foodlabels transport xylem transpiration circulation breathing
beaks rate bond indicator temperature spring moments balance stability
pulley power charge electroscope ohm wire network climate crystal twosupports
machine resistorcode capillary quadrat growth homeostasis
transect snell depth joint turgor response sense ear tension float buoyancy pendulum lens
relative distantlens habitat
`
    .trim()
    .split(/\s+/),
);
const representationIds = new Set(
  `
components series kidney reproduction particles digestion primarycell electron foodweb seedwind virtualmirror
bondmodel ionic isotopes decay organic traits selection meiosis cross blood bones
voltaic polychain dimensions gravitymodel wiring
`
    .trim()
    .split(/\s+/),
);
for (const e of experiments) {
  e.format =
    e.subject === "Computation"
      ? "Computation"
      : practicalIds.has(e.id)
        ? "Hands-on"
        : representationIds.has(e.id)
          ? "Model activity"
          : "Records & analysis";
}
