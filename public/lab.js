import {experiments,designs,university} from './experiments.js'
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fmt=x=>Number(x.toPrecision(7)).toString()
const grades=['All levels','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12','University']
const subjects=['All fields','Physics','Biology','Chemistry','Computation']
const level=r=>university[r]?'University':'Grade '+parseInt(r)
const modes=['Measured','Simulation','Computation']
const source=r=>university[r]?`<a href="${university[r]}" target="_blank" rel="noopener">MIT OpenCourseWare · ${{A:'Algorithms',S:'Computational thinking',N:'Numerical methods'}[r]} ↗</a>`:`<a href="https://drive.google.com/file/d/${designs[r]}/preview" target="_blank" rel="noopener">${level(r)} ${{P:'Physics',B:'Biology',C:'Chemistry',G:'General Science',I:'Integrated Science'}[r.slice(-1)]} ↗</a>`
const control=(id,values)=>`<select id="${id}" aria-label="${values[0]}">${values.map(v=>'<option>'+v+'</option>').join('')}</select>`
export function labHome(){
 return `<section id="lab"><div class="row"><h1>Hypothesis Lab</h1><span class="labcount">${experiments.length} investigations</span></div>
 <p>Plan a practical, record your own measurements or run an experiment on your device.</p>
 <div class="filters"><input type="search" id="findLab" aria-label="Search experiments" placeholder="Search experiments…">${control('field',subjects)}${control('grade',grades)}${control('kind',['All methods','Measurements','Simulation','Computation'])}</div>
 <details><summary>Curriculum &amp; safety notes</summary><p>Original activities linked by topic to KICD designs. Grade 12 material includes drafts. Links identify the relevant design, not an official list of compulsory experiments. University activities are inspired by MIT course topics.</p><p>Work with your teacher for physical experiments. Follow your school's approved procedure and protective equipment rules. Use supplied records or the simulation for hazardous processes. Never improvise with chemicals, live circuits, specimens or flames.</p></details>
 <div id="resultsCount" role="status"></div><div class="labgrid"></div></section>`
}
export function statistics(rows){
 const groups=new Map()
 for(const {x,y} of rows){if(!groups.has(x))groups.set(x,[]);groups.get(x).push(y)}
 return [...groups].sort(([a],[b])=>a-b).map(([x,values])=>{
 const n=values.length,mean=values.reduce((a,b)=>a+b,0)/n
 return {x,y:mean,n,sd:n>1?Math.sqrt(values.reduce((s,v)=>s+(v-mean)**2,0)/(n-1)):null}
 })
}
function plot(rows,e){
 const pts=statistics(rows)
 if(!pts.length)return ''
 const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y)
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
 const project=(v,a,b)=>a===b?.5:(v-a)/(b-a)
 const coords=pts.map(p=>[85+410*project(p.x,x0,x1),185-150*project(p.y,y0,y1)])
 const chart=pts.length<2?'':`<svg class="graph" viewBox="0 0 560 236" role="img" aria-label="Mean ${safe(e.y)} against ${safe(e.x)}"><path d="M85 25v160h420" stroke="#94a3b8" fill="none"/>
 <text x="85" y="16">${safe(e.y)}</text>
 ${[0,.5,1].map(f=>`<text x="79" y="${190-f*150}" text-anchor="end">${fmt(y0+(y1-y0)*f)}</text><text x="${85+410*f}" y="205" text-anchor="middle">${fmt(x0+(x1-x0)*f)}</text>`).join('')}
 <text x="290" y="230" text-anchor="middle">${safe(e.x)}</text>
 ${e.category?'':`<polyline fill="none" stroke="#327eae" stroke-width="2" points="${coords.join(' ')}"/>`}
 ${coords.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#f77538"/>`).join('')}</svg>`
 return chart+`<div class="tablewrap"><table><thead><tr><th>${safe(e.x)}</th><th>Repeats</th><th>Mean · ${safe(e.y)}</th><th>Sample SD</th></tr></thead><tbody>${pts.map(p=>`<tr><td>${fmt(p.x)}</td><td>${p.n}</td><td>${fmt(p.y)}</td><td>${p.sd===null?'—':fmt(p.sd)}</td></tr>`).join('')}</tbody></table></div>`
}
function download(e,data){
 const csv=rows=>rows.map(row=>row.map(v=>'"'+(typeof v==='string'&&/^\s*[=+@-]/.test(v)?"'":"")+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
 const content=csv([[e.title],['Hypothesis',data.hypothesis],['Controls',data.controls],['Conclusion',data.conclusion],['Method',e.x,e.y,'Observation'],...data.rows.map(r=>[r.mode,r.x,r.y,r.note])])
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/csv;charset=utf-8'}))
 a.download=e.id+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
export function mountLab(api,toast){
 const root=document.querySelector('#lab')
 const $=s=>root.querySelector(s)
 const filters=['#findLab','#field','#grade','#kind']
 let savedFilters=['',subjects[0],grades[0],'All methods']
 function list(){
 for(const [i,id] of filters.entries()){
 $(id).value=savedFilters[i]
 $(id).oninput=search
 }
 search()
 }
 function search(){
 savedFilters=filters.map(id=>$(id).value)
 const [q,subject,grade,method]=savedFilters
 const visible=experiments.filter(e=>(subject===subjects[0]||e.subject===subject)&&(grade===grades[0]||e.refs.some(r=>level(r)===grade))&&
 (method==='All methods'||method==='Measurements'&&e.subject!=='Computation'||method==='Simulation'&&e.run&&e.subject!=='Computation'||method==='Computation'&&e.subject==='Computation')&&
 [e.title,e.x,e.y,e.method,e.subject].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 $('#resultsCount').textContent=visible.length?visible.length+' matching experiments':'No matching experiments. Try another level or field.'
 $('.labgrid').innerHTML=visible.map(e=>`<button data-open="${e.id}" class="labcard ${e.subject}"><small>${e.subject} · ${[...new Set(e.refs.map(level))].join(', ')}</small><strong>${safe(e.title)}</strong><span>${safe(e.x)} → ${safe(e.y)}</span><b>${e.subject==='Computation'?'Run computation':e.run?'Measure or simulate':'Record observations'} ↗</b></button>`).join('')
 }
 list()
 root.onclick=async ev=>{
 const button=ev.target.closest('[data-open]')
 if(!button)return
 button.disabled=true
 const id=button.dataset.open
 try{
 const book=await api('notebook',{id})
 if(root.isConnected&&button.isConnected)open(experiments.find(e=>e.id===id),book)
 }catch(err){toast(err.message)}finally{button.disabled=false}
 }
 function open(e,book){
 const data=book.data||{hypothesis:'',controls:'',conclusion:'',rows:[]}
 const compute=e.subject==='Computation'
 const methods=compute?[modes[2]]:modes.slice(0,e.run?2:1)
 root.innerHTML=`<button class="link" id="catalog">← All experiments</button><h1>${safe(e.title)}</h1>
 <div class="refs">${e.refs.map(source).join(' · ')}</div>
 <div class="labdesk"><div class="panel"><div class="eyebrow">01 · Plan</div><h3>How does ${safe(e.x.toLowerCase())} affect ${safe(e.y.toLowerCase())}?</h3>
 <p>${safe(e.method)}</p>${compute?'':'<small>Only collect physical data under teacher supervision. For demonstrations, enter readings provided by your teacher.</small>'}
 <label>Hypothesis<textarea id="hypothesis" maxlength="2000" placeholder="I predict … because …"></textarea></label>
 <label>Controls and equipment<textarea id="controls" maxlength="2000" placeholder="What stays the same? How will you measure?"></textarea></label></div>
 <div class="panel"><div class="eyebrow">02 · Experiment</div>
 <label>Data source${control('mode',methods)}</label><p id="model"></p>
 <div class="inputs"><label>${safe(e.x)}<input type="number" step="any" id="x" required></label>
 <label id="manual">${safe(e.y)}<input type="number" step="any" id="y" required></label></div>
 <label>Observation<input id="note" maxlength="240" placeholder="Colour, conditions or anomalies"></label>
 <button class="primary" id="recordLab"></button><p id="latest" role="status"></p></div></div>
 <div class="panel"><div class="row"><div class="eyebrow">03 · Results & analysis</div><button class="outline" id="exportLab">Export CSV</button></div>
 <div id="readings"></div><label>Conclusion and limitations<textarea id="conclusionLab" maxlength="2000" placeholder="Use numbers from your trials. Does the evidence support your hypothesis? What could affect your results?"></textarea></label>
 <footer><button id="saveLab" class="primary">Save notebook</button> <small id="statusLab" role="status"></small></footer></div>`
 scrollTo(0,0)
 let dirty=false,busy=false,version=0
 function changed(){dirty=true;version++;$('#statusLab').textContent='Unsaved changes'}
 async function save(){
 if(busy)return
 const current=version
 busy=true;$('#saveLab').disabled=true
 try{
 const result=await api('notebook',{id:e.id,data,revision:book.revision})
 book.revision=result.revision
 dirty=current!==version
 $('#statusLab').textContent=dirty?'Unsaved changes':'Saved to your account'
 }catch(err){$('#statusLab').textContent=err.message;toast(err.message)}
 finally{busy=false;$('#saveLab').disabled=false}
 if(dirty&&current!==version)save()
 }
 for(const key of ['hypothesis','controls','conclusion']){
 const field=$(key==='conclusion'?'#conclusionLab':'#'+key)
 field.value=data[key];field.oninput=()=>{data[key]=field.value;changed()}
 field.onchange=save
 }
 $('#saveLab').onclick=save
 $('#exportLab').onclick=()=>download(e,data)
 $('#catalog').onclick=()=>{
 if(dirty&&!busy&&!confirm('Leave without saving your latest changes?'))return
 root.innerHTML=labHome().split('<section id="lab">')[1].split('</section>')[0];list();scrollTo(0,0)
 }
 function mode(){
 const manual=$('#mode').value===modes[0]
 $('#manual').hidden=!manual
 $('#model').textContent=manual?'Enter observed values. Repeat a setting to estimate variability.':(compute?'Run the algorithm on this device. ':e.model+' ')+ 'Input range '+e.min+' to '+e.max+'.'
 $('#x').value=manual?'':e.initial
 $('#x').step=compute?'1':'any'
 $('#x').min=manual?-1e15:e.min;$('#x').max=manual?1e15:e.max
 $('#y').value='';$('#latest').textContent=''
 $('#recordLab').textContent=manual?'Record measurement':compute?'Run computation':'Run simulation'
 }
 $('#mode').onchange=mode;mode()
 function display(){
 $('#readings').innerHTML=data.rows.length?methods.map(m=>{
 const rows=data.rows.filter(r=>r.mode===m)
 if(!rows.length)return ''
 return `<h3>${m} · ${rows.length} trials</h3><div class="tablewrap"><table><thead><tr><th>${safe(e.x)}</th><th>${safe(e.y)}</th><th>Observation</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td>${fmt(r.x)}</td><td>${fmt(r.y)}</td><td>${safe(r.note)}</td><td><button data-remove="${data.rows.indexOf(r)}" class="link">Remove</button></td></tr>`).join('')}</tbody></table></div>${plot(rows,e)}`
 }).join(''):'<p>Record your first trial. Compare at least two settings and repeat each one.</p>'
 }
 $('#readings').onclick=ev=>{
 const index=ev.target.dataset.remove
 if(index!==undefined&&confirm('Remove this trial?')){data.rows.splice(+index,1);changed();display();save()}
 }
 $('#recordLab').onclick=()=>{
 if(!data.hypothesis.trim()){$('#hypothesis').focus();return toast('Write your prediction before collecting data.')}
 if(data.rows.length>=100)return toast('Notebook limit reached. Export your observations.')
 const mode=$('#mode').value
 if(!$('#x').reportValidity()||mode===modes[0]&&!$('#y').reportValidity())return
 const x=$('#x').valueAsNumber,y=mode===modes[0]?$('#y').valueAsNumber:e.run(x)
 if(!Number.isFinite(y)||Math.abs(y)>1e15)return toast('Check your reading.')
 data.rows.push({mode,x,y,note:$('#note').value})
 $('#latest').textContent=e.y+' = '+fmt(y)
 $('#note').value='';$('#y').value=''
 changed();display();save()
 }
 display()
 }
}

