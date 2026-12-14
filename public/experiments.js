export const designs={"7I": "1jbicj1qkLFEV_ZXwO8Kmlw7KzGhZD2ri", "8I": "1RpqZRmeMywbc1Tya0_x-tNJBs75Gy0-v", "9I": "18QAC1qZzTWQv4vso-y1c5qaY9YxeSaUp", "10B": "146apd-v5RRjkag1oqn214pPStKsSIanK", "10C": "1R293rOfFoxio7GqwY-mVAolmLDnnHnQ2", "10G": "18-lTCJ258Gno5vyBKnwXV7gd00CxPZtW", "10P": "1vBYR4lx-zLtdjAe3n9FCJv7D0wiLhAGc", "11B": "1JqMHCxYA2nCucmO7YEDKawQ7xr_ub1Cc", "11C": "1Xp7ws5c4_FEE84KdHw9YFEuaz1S_8xaz", "11G": "1vWVsPhCo-L0RIDc8IQek9f8TNXqc8XgU", "11P": "1RVLrkaBcX1ZgbSjJ3d21CaCW1A84ZDSQ", "12B": "1YNHD3E0kZ55o_B2HBtcWQPKttHBA6-W1", "12C": "1GcLr251w5DqDlHQXTtdFy3HPdS6jWf1q", "12G": "1sZigVO4-SD6cxio9wXcbAkPuL5u14GG0", "12P": "19s1ooB6CzN5RB9hAz85T0HemYdCx3sf9"}
export const university={
 A:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
 N:"https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/",
 S:"https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/"
}
export const experiments=[]
function computation(id,ref,title,x,y,method,min,max,initial,run){
 experiments.push({id,refs:[ref],subject:"Computation",title,x,y,method,min,max,initial,run,model:method})
}
const size='Array length'
computation('binary','A','Binary search',size,'Comparisons','Search the sorted integers 0 through n − 1 for n. Halve the remaining interval after each comparison. Double n repeatedly and compare the cost with linear search.',1,1000000,64,n=>{
 let lo=0,hi=n-1,count=0
 while(lo<=hi){const mid=Math.floor((lo+hi)/2);count++;if(mid<n)lo=mid+1;else hi=mid-1}
 return count
})
computation('linear','A','Linear search',size,'Comparisons','Scan the sorted integers 0 through n − 1 for n. Try lengths 16, 32, 64 and 128. What fraction of the array must be searched?',1,1000000,64,n=>{
 let count=0
 for(let i=0;i<n;i++){count++;if(i===n)break}
 return count
})
computation('insertion','A','Insertion sort',size,'Key comparisons','Insert each key into the sorted prefix of a descending array. Double its length. Test whether the cost grows like n² by comparing count divided by n².',2,4000,100,n=>{
 const a=Array.from({length:n},(_,i)=>n-i)
 let c=0
 for(let i=1;i<n;i++){let j=i,v=a[i];while(j>0){c++;if(a[j-1]<=v)break;a[j]=a[j-1];j--}a[j]=v}
 return c
})
computation('merge','A','Merge sort',size,'Key comparisons','Recursively split a descending list and merge sorted halves. Use powers of two. Compare against insertion sort on the same input.',2,32768,128,n=>{
 let count=0
 function sort(a){
 if(a.length<2)return a
 const m=a.length>>1,l=sort(a.slice(0,m)),r=sort(a.slice(m)),out=[]
 let i=0,j=0
 while(i<l.length&&j<r.length){count++;out.push(l[i]<r[j]?l[i++]:r[j++])}
 return out.concat(l.slice(i),r.slice(j))
 }
 sort(Array.from({length:n},(_,i)=>n-i));return count
})
computation('pi','S','Monte Carlo estimate of π','Random points','Estimated π','Sample uniform points in a unit square. Multiply the fraction inside a quarter circle of radius one by four. Repeat each size five times and compare the spread.',10,1000000,1000,n=>{
 let hits=0;for(let i=0;i<n;i++)if(Math.random()**2+Math.random()**2<=1)hits++
 return 4*hits/n
})
computation('walk','S','Random walk','Steps per walk','RMS displacement','Start 200 walkers at zero. Each step moves left or right with equal probability. Compare root mean square distance with √n across repeats.',1,10000,100,n=>{
 let s=0;for(let i=0;i<200;i++){let d=0;for(let j=0;j<n;j++)d+=Math.random()<.5?-1:1;s+=d*d}return Math.sqrt(s/200)
})
computation('trap','N','Numerical integration','Subintervals','Absolute error','Approximate the integral of x² from 0 to 1 by trapezoids of equal width. Compare with 1/3. Does doubling n reduce the error by a factor of four?',1,100000,10,n=>{
 let s=.5;for(let i=1;i<n;i++)s+=(i/n)**2;return Math.abs(s/n-1/3)
})
computation('euler','N','Euler integration','Time steps','Absolute error','For y′ = y, y(0) = 1, step to t = 1 with y ← y + y/n. Compare against e. How does the error change as the step size falls?',1,100000,20,n=>{
 let y=1;for(let i=0;i<n;i++)y+=y/n;return Math.abs(y-Math.E)
})
computation('newton','N','Newton iteration','Iterations','Absolute error','Start at x = 10 and solve x² = 2 by replacing x with (x + 2/x)/2. Compare with √2. Locate the floating-point precision limit.',1,16,3,n=>{
 let x=10;for(let i=0;i<n;i++)x=(x+2/x)/2;return Math.abs(x-Math.SQRT2)
})
computation('roundoff','N','Floating-point cancellation','Exponent k','Absolute error','Approximate the slope of sin(x) at x = 1 by forward differences with h = 10⁻ᵏ. Compare with cos(1). Explain why the smallest h may give a poor answer.',1,18,4,k=>{
 const h=10**-k;return Math.abs((Math.sin(1+h)-Math.sin(1))/h-Math.cos(1))
})
computation('jacobi','N','Jacobi linear solver','Iterations','Maximum residual','Solve 4x + y = 9 and x + 3y = 8 from (0, 0). Update both unknowns from the previous pair. Track the largest absolute equation mismatch.',1,32,2,n=>{
 let x=0,y=0;for(let i=0;i<n;i++) [x,y]=[(9-y)/4,(8-x)/3];return Math.max(Math.abs(4*x+y-9),Math.abs(x+3*y-8))
})
computation('bisection','N','Bisection search','Iterations','Absolute error','Bracket √2 between 1 and 2. Keep the half containing the root. Compare the midpoint with √2 after each iteration and contrast with Newton iteration.',1,52,6,n=>{
 let a=1,b=2;for(let i=0;i<n;i++){let m=(a+b)/2;if(m*m>2)b=m;else a=m}return Math.abs((a+b)/2-Math.SQRT2)
})

function field(subject,lines){
 for(const line of lines.trim().split('\n')){
 const [id,links,title,x,y,method]=line.trim().split('|')
 const pages=links.split(' ')
 experiments.push({id,subject,refs:pages.map(p=>p.split(':')[0]),pages,title,x,y,method,category:x.includes('code')})
 }
}
field('Biology',`
cells|8I:21 10B:20 10G:17|Plant and animal cells|Slide code|Cells with a visible wall (%)|Use labelled prepared slides at the same magnification. Code plant as 1 and animal as 2. Count visible walls in ten complete cells per field. Repeat across fields. Note other structures.
scale|8I:22 10B:20|Microscope magnification|Total magnification (×)|Field diameter (mm)|View a transparent millimetre grid. Multiply the eyepiece and objective powers. Count divisions spanning the centre at each power. Compare the products of diameter and power.
cellsize|10B:20|Estimating cell size|Cells across field|Estimated width (µm)|Use calibrated micrographs from the same sample. Divide the field width in micrometres by the number of cells spanning it. Note the orientation and partial cells.
osmosis|8I:23|Osmosis in potato tissue|Salt concentration (%)|Mass change (%)|Compare equal potato strips supplied by a teacher in water and different food-grade salt solutions. Keep immersion time and temperature fixed. Blot consistently. Enter 100 × (final − initial mass) / initial mass. Locate zero change.
diffusion|8I:23|Diffusion in still water|Elapsed time (s)|Colour front radius (mm)|Place one drop of food colour at the centre of shallow still water over a grid. Without stirring, measure the spread at equal times. Repeat at the same depth and temperature.
leaf|9I:21 10B:26|Leaf structure and light|Leaf code|Area (cm²)|Compare sun and shade leaves of the same plant using outlines on a centimetre grid. Define codes for exposure. Count whole and partial squares and note vein pattern.
starch|9I:22 10B:26|Light and photosynthesis|Hours in light|Starch-positive area (%)|Use teacher-provided images of tested leaves with masked and exposed regions. Score the fraction of dark grid squares in each region. Compare matched leaves after different exposure times.
chlorophyll|9I:22|Chlorophyll and starch|Green area (%)|Starch-positive area (%)|Align photographs of variegated leaves before and after a teacher demonstration. Compare green and positive grid counts for equal-sized regions under the same light.
co2plant|9I:22|Carbon dioxide and photosynthesis|CO₂ level (ppm)|Starch-positive area (%)|Read matched plant chamber records supplied by your teacher. Score equal areas of test images. Hold temperature, illumination and exposure time constant.
teeth|9I:23|Dentition and feeding|Skull code|Grinding teeth count|Compare labelled model skulls or diagrams. Count premolars and molars on one jaw for each code. Record cusp shape, incisor position and diet in the notes.
pollination|9I:25 11B|Flower visitors|Observation time (min)|Visits|Observe one patch of flowers from a distance. Count landings at regular elapsed times. Repeat at another time of day with the same patch and note weather conditions.
seedwind|9I:26|Seed dispersal by wind|Paper wing length (cm)|Landing distance (cm)|Model seeds with folded paper. Release from the same low height in a gentle fixed air current. Keep mass similar and measure horizontal drift over repeated releases.
foodweb|9I:28|Food webs and interdependence|Species removed from model|Remaining feeding links|Draw a local food web from observation records. Remove one species card at a time and count surviving links. Repeat in a different order. Do not remove living organisms.
survey|10B:17|Specimen survey methods|Survey area (m²)|Distinct visible types|Photograph expanding plots without collecting organisms. Count distinguishable plant types using the same identification guide and time per unit area. Record ambiguous sightings.
food|10B:23 10G:19|Food tests and nutrients|Food sample code|Positive tests|Use your teacher’s colour records for starch, reducing sugar, protein, fat and vitamin C. Compare each with its positive and negative reference. Count positives and name the observed changes.
enzyme|10B:23|Enzyme activity|Temperature (°C)|Time to endpoint (s)|Compare a teacher-supplied time series for the same enzyme and substrate. Record when the indicator reaches a common colour threshold. Keep pH and starting amounts fixed.
xylem|10B:28 10G:21|Water transport in stems|Time (min)|Dye height (mm)|Observe teacher-prepared celery stalks in food-coloured water. Measure colour rise from a marked waterline. Keep stalk size and room conditions similar. Identify the coloured tissue.
transpiration|10B:28 10G:21|Transpiration and leaf area|Leaf area (cm²)|Water loss (g/h)|Compare teacher-prepared leafy shoots with covered water reservoirs. Use a reservoir without a shoot as a control. Subtract control mass loss and divide by elapsed hours. Keep airflow constant.
vascular|10B:28|Vascular bundles|Stem type code|Bundle count|Use prepared transverse sections of monocot and dicot stems at matched scale. Count bundles, then note whether their distribution is scattered or ring-like.
girdle|10B:30|Evidence for sugar transport|Days after observation began|Stem diameter difference (mm)|Read dated images from a supplied girdling case study. Compare diameters above and below the same mark using a scale. Include an intact comparison stem. Do not damage plants.
respiration|10B:31 10G:23|Respiration data|Time (min)|Cumulative gas volume (mL)|Use recorded class data for aerobic and anaerobic respiration. Plot one series per run, describe the control in notes and compare slopes over the same interval.
beaks|10B:35|Feeding adaptations|Tool code|Items transferred|Compare a spoon and blunt tongs as model beaks. Transfer identical paper pellets between cups for equal intervals. Repeat in alternating order to reduce practice effects.
circulation|10B:37 11G|Circulation through the heart|Beat rate (per min)|Flow (mL/min)|Use a labelled pump model with water. Count cycles in a minute and collect the output in a measuring jug. Keep stroke volume fixed. Trace the direction through valves.
breathing|10B:41 11G|Model lung ventilation|Diaphragm travel (cm)|Balloon width (cm)|Use a teacher-assembled lung model. Move the flexible base down in measured steps. Record inflation at eye level and explain the pressure change. Keep connections sealed.
rq|10B:40|Respiratory quotient|Oxygen uptake (mL)|CO₂ released (mL)|Use paired gas-exchange readings over the same time interval from a supplied dataset. Divide carbon dioxide output by oxygen input for each trial and compare food types.
germination|10G:25 11B|Seed germination|Days observed|Germination (%)|Count visible radicles in dated photographs of matched seed trays. Divide by the original seed count and multiply by 100. Compare water availability using separate series.
`)
field('Chemistry',`
particles|8I:13 10G:32 9I:13|Atom and molecule models|Molecule count|Total atoms|Use coloured counters to model identical water molecules. Vary the number of molecules. Count each colour separately, then sum and explain the fixed ratio.
phase|8I:15|Physical change in ice|Elapsed time (min)|Temperature (°C)|Follow an ice and water mixture warming at room temperature. Keep the sensor away from the container wall. Record visible ice and identify any temperature plateau.
change|8I:15|Reversible changes|Sample code|Recovered mass (g)|Compare equal masses of salt and sand in separate water samples. Observe settling and recover solids through teacher-approved separation and air drying. Note evidence for physical change.
boil|8I:16 10G:38|Boiling point and purity|Dissolved salt (g/L)|Boiling point (°C)|Read a teacher demonstration or a recorded heating curve. Compare plateau temperatures at the same atmospheric pressure. Note whether the samples are pure or mixtures.
fire|8I:17|Fire triangle evidence|Cover volume (mL)|Extinction time (s)|Analyse a recorded teacher demonstration with different covers over identical flames. Time from covering to extinction. Explain which combustion requirement changed. Use video only.
metals|9I:15 10G:35|Properties of metals and alloys|Material code|Mass (g)|Weigh equal-volume labelled solid samples. Record lustre and magnet response. Compare their mass rankings with published densities.
rust|9I:15|Conditions for rusting|Exposure time (days)|Rusted area (%)|Compare dated images of iron exposed to different moisture conditions. Count affected grid squares at each time. Use matched initial surfaces and record the comparison condition.
hardness|9I:17|Water hardness and softening|Water sample code|Soap drops|Compare equal volumes of teacher-approved water samples with the same soap and agitation. Count drops needed for a persistent lather. Compare with a softened sample. Do not drink.
bond|10G:37 10C|Bonding and physical properties|Substance code|Conductivity (µS/cm)|Compare conductivity meter readings for distilled water, sugar solution and salt solution. Use the same temperature and comparable concentrations. Interpret using mobile ions.
indicator|10G:40 10C|Acids, bases and indicators|Sample code|pH|Compare pH strips for water, diluted food vinegar and baking soda solution in separate cups. Use equal volumes and a common colour chart. Record indicator colour. Keep samples separate.
rate|10G:43 11C|Surface area and reaction time|Number of tablet pieces|Time until fizzing stops (s)|Compare identical effervescent tablets supplied whole or divided by a teacher in open cups of water. Keep total mass, temperature and volume equal. Use a common endpoint. Do not ingest.
`)

field('Physics',`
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
decay|10P:40 12C|Random decay model|Round number|Counters remaining|Start with 100 coins. Toss the remaining coins each round, remove heads and count survivors. Repeat from scratch and compare with the expected half-life. No radioactive material is involved.
charge|10P:45 12G|Electrostatic charging|Rubbing strokes|Paper pieces attracted|Use a dry plastic ruler and cloth at a fixed distance from identical paper pieces. Count lifted pieces after a set number of strokes. Reset charge between runs.
electroscope|10P:46 12G|Electroscope response|Rod distance (cm)|Leaf angle (°)|Move a charged plastic rod toward a classroom electroscope without touching the cap. Use a protractor behind the leaves. Compare with an uncharged rod.
ohm|10P:48 12G|Ohm’s law|Potential difference (V)|Current (mA)|Use a current-limited school trainer with a 100 Ω fixed resistor. Read its voltmeter and ammeter for several settings. Hold temperature constant and estimate resistance using amperes.
wire|10P:49|Resistivity and wire length|Length (m)|Resistance (Ω)|On an unpowered resistance board, measure sections of the same uniform wire with an ohmmeter. Subtract lead resistance. Multiply the slope by cross-sectional area in m².
network|10P:48 12G|Resistor networks|Identical resistors|Equivalent resistance (Ω)|Compare unpowered 100 Ω resistor networks on a training board with a meter. Record parallel combinations. Use notes to compare the corresponding series values.
bridge|10P:49|Balanced Wheatstone bridge|Balance length (cm)|Unknown resistance (Ω)|Read a teacher-operated metre bridge at zero detector current. With a 10 Ω reference on the right, use the left length divided by the remaining length to infer the left resistance.
semiconductor|10P:52|Thermistor response|Temperature (°C)|Resistance (Ω)|Read a teacher-provided negative-temperature-coefficient sensor dataset. Compare resistance at regular temperature intervals against a metal resistor control.
climate|10P:56|Surface warming|Exposure time (min)|Temperature rise (°C)|Compare light and dark cards under the same daylight with identical temperature probes. Subtract the starting value. Keep wind and exposure similar. Discuss why this tests absorption only.
orbit|10P:59 12P|Planetary motion|Orbital radius (AU)|Period (years)|Use published planet data. Compare the square of orbital period with the cube of orbital radius for objects orbiting the Sun.
motion|10G:49 11P|Linear motion|Elapsed time (s)|Displacement (m)|Track a cart moving along a taped line using timestamped video. Mark positions at regular intervals. Compare adjacent slopes to distinguish acceleration from uniform motion.
gravity|10G:49 11P|Free fall|Time (s)|Distance fallen (m)|Use slow-motion footage of a soft ball released from rest beside a scale. Calculate time from frame count. Compare displacement with time squared.
induction|10G:54 12P|Electromagnetic induction|Magnet speed (cm/s)|Peak induced voltage (mV)|Move a classroom magnet relative to a coil connected only to a sensitive meter. Record peak readings for different speeds. Reverse direction and note polarity.
`)
field('Chemistry',`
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
crystal|10C:35 11C|Crystallisation of salts|Time (days)|Crystal length (mm)|Observe teacher-prepared table salt crystals through a container. Track the same crystal against a scale at the same time daily. Note changes in solution level.
moisture|10C:36|Salts exposed to air|Exposure time (h)|Mass change (g)|Use teacher records of salts in the same humidity. Subtract starting masses and note any changes of appearance. Distinguish moisture uptake from water loss.
`)
field('Biology',`
kidney|7I:27 11B:45|Kidney filtration model|Bead diameter (mm)|Fraction retained (%)|Model size selection with a sieve and paper beads of known size. Count retained beads from equal batches. Explain which features of a nephron the model omits.
key|11B:19|Dichotomous keys|Key version code|Correct identifications (%)|Build paired yes or no decisions for leaf photographs. Have a classmate classify the same shuffled set with each key. Compare results against the supplied identifications.
quadrat|11B:16 12G|Population density by quadrat|Plot code|Plants per m²|Place a one square metre frame at randomly chosen locations in two approved areas. Count one plant type using a consistent boundary rule. Repeat without removing plants.
mitosis|11B:22 12G|Mitotic index|Image field code|Dividing cells (%)|Examine labelled prepared root tip micrographs at identical scale. Count dividing cells and all cells in each field. Note chromosome arrangements by stage.
flower|11B:26|Flower structure|Flower type code|Stamen count|Inspect labelled floral photographs with a hand lens or zoom. Count stamens and note pollen position, stigma shape and petal colour. Relate traits to pollination.
fruit|11B:27|Fruit placentation|Fruit code|Seed chambers|Observe prepared fruit sections. Count chambers in comparable cross-sections, sketch seed attachment positions and classify the pattern.
growth|11B:30 10G:25|Plant growth curve|Time (days)|Plant height (cm)|Measure marked classroom plants from soil level to the shoot tip at a fixed time. Compare growth increments with images of seed development. Note leaf number.
metamorphosis|11B:41|Insect life cycles|Day|Body length (mm)|Measure calibrated images from a supplied life history. Record developmental stages. Compare complete and incomplete metamorphosis using observations.
homeostasis|11B:43|Cooling by evaporation|Time (min)|Temperature difference (°C)|Compare damp and dry coverings on identical classroom thermometers in the same airflow. Subtract the wet reading from the dry reading. Discuss limitations as a model of sweating.
`)

