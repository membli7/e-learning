import {experiments, designs, university} from './public/experiments.js'
import {writeFileSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const pages={'7I':43,'8I':37,'9I':39,'10B':44,'10C':40,'10G':58,'10P':62,'11B':48,'11C':30,'11G':46,'11P':47,'12B':38,'12C':40,'12G':55,'12P':49}
const subjects={I:'Integrated Science',G:'General Science',B:'Biology',C:'Chemistry',P:'Physics'}
const names={A:'Algorithms',N:'Numerical methods',S:'Computational thinking and data science'}
const source=k=>university[k]||'https://drive.google.com/file/d/'+designs[k]+'/preview'
const title=k=>names[k]||'Grade '+parseInt(k)+' '+subjects[k.at(-1)]
const entries=k=>experiments.filter(e=>e.refs.includes(k))
const page=(e,k)=>Number(e.pages[e.refs.indexOf(k)].split(':')[1])
const count=f=>experiments.filter(f).length

let out=`# Hypothesis Lab curriculum map

Reviewed 14 December 2026. This inventory covers the regular [KICD Junior School designs](https://kicd.ac.ke/cbc-materials/curriculum-designs/junior-school-designs/) and [Senior School designs](https://kicd.ac.ke/cbc-materials/curriculum-designs/senior-school-designs/) for Integrated Science, Biology, Chemistry, Physics and General Science. Reader pages start at the cover. Check the linked edition before planning lessons. Grade 10 and 11 covers showed 2025 and Grade 12 showed 2026. The Grade 12 Physics cover was marked draft.

The review used the public readers to index activity terms across ${Object.values(pages).reduce((a,b)=>a+b,0)} pages of 15 designs, followed by topic checks. Counts below are Lumio investigations linked to a topic on that page. Some extend a concept through an original measurement, analogy or model. Several related practicals can be represented by one investigation and the same activity can serve multiple grades. The counts do not represent a KICD total or certify that every classroom procedure is reproduced. This scope excludes legacy Form syllabuses, publisher-specific exercises and separate adapted designs.

There are ${count(e=>e.pages)} school notebooks with manual data entry, of which ${count(e=>e.pages&&e.run)} also have a simulation. The other ${count(e=>e.example)} include explicitly fictional practice datasets. For physical work, use the school’s approved apparatus, safety assessment and teacher supervision. Hazardous demonstrations and biological workflows use records, diagrams, models or simulations. An analysis of records cannot assess physical handling skills.

## Source inventory

| KICD public reader | Pages | Related notebooks |
| --- | ---: | ---: |
`
for(const k of Object.keys(designs)){
 assert(pages[k])
 out+='| ['+title(k)+']('+source(k)+') | '+pages[k]+' | '+entries(k).length+' |\n'
}
for(const k of Object.keys(designs)){
 out+='\n## '+title(k)+'\n\n| Reader page | Investigation | Independent variable or grouping | Outcome | Also available |\n| ---: | --- | --- | --- | --- |\n'
 for(const e of entries(k).sort((a,b)=>page(a,k)-page(b,k))){
 const n=page(e,k)
 assert(Number.isInteger(n)&&n>=1&&n<=pages[k],e.id)
 out+='| '+n+' | '+e.title+' | '+e.x+' | '+e.y+' | '+(e.run?'Simulation':'Example data')+' |\n'
 }
}
out+='\n## University computation\n\nThese original exercises run locally using algorithms associated with the following MIT OpenCourseWare subjects. Experiment with input size, accuracy, variability and computational cost.\n'
for(const k of Object.keys(university)){
 out+='\n### ['+title(k)+']('+source(k)+')\n\n'
 for(const e of entries(k))out+='- '+e.title+' · '+e.x+' → '+e.y+'\n'
}
if(process.argv.includes('--check'))assert.equal(readFileSync('CURRICULUM.md','utf8').replaceAll('\r',''),out)
else writeFileSync('CURRICULUM.md',out)

