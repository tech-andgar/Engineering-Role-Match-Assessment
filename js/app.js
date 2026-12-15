/* ============================================================
   APP LOGIC — rendering, navigation, scoring, results.
   ------------------------------------------------------------
   You should not need to edit this file when adding/editing roles
   or competencies — everything here reads COMPETENCIES / QUESTIONS
   (data/competencies.js) and ROLES / OVERRIDES / weightFor /
   COMPANY_TEXT (data/roles.js) dynamically, including all the counts
   shown in the UI (competencies, questions, roles). Edit those two
   data files instead; this file adapts automatically.
   ============================================================ */

const TOTAL_QUESTIONS = COMPETENCIES.reduce((sum,[id])=> sum + QUESTIONS[id].length, 0);

/* ---- STATE ---- */
let answers = {}; // compId -> [score,score,score]
let currentComp = 0;

function initCounts(){
  document.querySelectorAll('.js-competency-count').forEach(el=> el.textContent = COMPETENCIES.length);
  document.querySelectorAll('.js-question-count').forEach(el=> el.textContent = TOTAL_QUESTIONS);
  document.querySelectorAll('.js-role-count').forEach(el=> el.textContent = ROLES.length);
}

function buildWeightTable(){
  let html = `<table class="weights"><thead><tr><th class="rowlabel">Competency</th>`;
  ROLES.forEach(r=> html += `<th>${r[1].replace(/ /g,'<br>')}</th>`);
  html += `</tr></thead><tbody>`;
  COMPETENCIES.forEach(c=>{
    html += `<tr><td class="rowlabel">${c[1]}</td>`;
    ROLES.forEach(r=>{
      const w = weightFor(r[0], c[0]);
      html += `<td class="w${w}">${w}</td>`;
    });
    html += `</tr>`;
  });
  html += `</tbody></table>`;
  document.getElementById('weightTableHolder').innerHTML = html;
}

function startAssessment(){
  document.getElementById('startscreen').style.display='none';
  document.getElementById('app').style.display='block';
  renderComp();
  window.scrollTo(0,0);
}

function renderComp(){
  const N = COMPETENCIES.length;
  const [id,name] = COMPETENCIES[currentComp];
  document.getElementById('progLabel').textContent = `COMPETENCY ${currentComp+1} / ${N} — ${name.toUpperCase()}`;
  document.getElementById('progPct').textContent = Math.round((currentComp)/N*100)+'%';
  document.getElementById('progFill').style.width = (currentComp/N*100)+'%';
  document.getElementById('compTitle').textContent = `${currentComp+1}. ${name}`;
  const qs = QUESTIONS[id];
  if(!answers[id]) answers[id] = qs.map(()=>null);
  let html = '';
  qs.forEach((q,qi)=>{
    html += `<div class="qcard"><div class="qtype">${q.t==='mcq'?'Multiple Choice':q.t==='lk'?'Likert 1–5':'Scenario'}</div><div class="qtext">${q.q}</div>`;
    if(q.t==='lk'){
      html += `<div class="likert-row">`;
      for(let v=1; v<=5; v++){
        const sel = answers[id][qi]===v ? 'sel':'';
        html += `<div class="likert-btn ${sel}" onclick="setAnswer('${id}',${qi},${v})">${v}</div>`;
      }
      html += `</div><div class="likert-caps"><span>Strongly disagree</span><span>Strongly agree</span></div>`;
    } else {
      html += `<div class="opts">`;
      q.o.forEach((opt,oi)=>{
        const sel = answers[id][qi]===opt[1] ? 'sel':'';
        html += `<div class="opt ${sel}" onclick="setAnswer('${id}',${qi},${opt[1]})">${opt[0]}</div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;
  });
  document.getElementById('qcards').innerHTML = html;
  document.getElementById('prevBtn').disabled = currentComp===0;
  updateNext();
}

function setAnswer(compId, qi, score){
  answers[compId][qi] = score;
  renderComp();
}

function updateNext(){
  const [id] = COMPETENCIES[currentComp];
  const done = answers[id].every(v=>v!==null);
  document.getElementById('nextBtn').disabled = !done;
  document.getElementById('nextBtn').textContent = currentComp===COMPETENCIES.length-1 ? 'See Results →' : 'Next →';
}

function prevComp(){
  if(currentComp>0){ currentComp--; renderComp(); window.scrollTo(0,0);}
}
function nextComp(){
  if(currentComp<COMPETENCIES.length-1){ currentComp++; renderComp(); window.scrollTo(0,0);}
  else { showResults(); }
}

/* ============================= SCORING ============================= */
function computeCompetencyScores(){
  const scores = {};
  COMPETENCIES.forEach(([id])=>{
    const a = answers[id];
    const avg = a.reduce((s,v)=>s+v,0)/a.length; // 1-5
    scores[id] = Math.round((avg/5)*100);
  });
  return scores;
}

function computeRoleMatches(compScores){
  return ROLES.map(([id,name,tags])=>{
    let num=0, den=0;
    COMPETENCIES.forEach(([cid])=>{
      const w = weightFor(id,cid);
      num += compScores[cid]*w;
      den += w;
    });
    return {id,name,tags,score:Math.round(num/den)};
  }).sort((a,b)=>b.score-a.score);
}

function topWeighted(roleId, n){
  return COMPETENCIES.map(([cid,name])=>({cid,name,w:weightFor(roleId,cid)}))
    .sort((a,b)=>b.w-a.w).slice(0,n);
}

function companiesFor(tags){
  const uniq = [...new Set(tags)];
  return uniq.map(t=>COMPANY_TEXT[t]).join('; and ');
}

function showResults(){
  const compScores = computeCompetencyScores();
  const roleMatches = computeRoleMatches(compScores);
  const top5 = roleMatches.slice(0,5);
  const topRole = top5[0];

  const strengths = COMPETENCIES.map(([id,name])=>({id,name,v:compScores[id]}))
    .filter(c=>c.v>=75).sort((a,b)=>b.v-a.v).slice(0,6);
  let gapThreshold = 45;
  let gaps = COMPETENCIES.map(([id,name])=>({id,name,v:compScores[id]})).filter(c=>c.v<=gapThreshold);
  if(gaps.length<3){ gapThreshold=55; gaps = COMPETENCIES.map(([id,name])=>({id,name,v:compScores[id]})).filter(c=>c.v<=gapThreshold); }
  gaps = gaps.sort((a,b)=>a.v-b.v).slice(0,6);

  // learning priorities: gaps weighted >=2 in top role, else in top3 roles combined
  let priorities = gaps.filter(g=> weightFor(topRole.id,g.id)>=2);
  if(priorities.length<3){
    const extra = gaps.filter(g=> !priorities.includes(g) && top5.slice(0,3).some(r=>weightFor(r.id,g.id)>=2));
    priorities = priorities.concat(extra);
  }
  priorities = priorities.slice(0,5);
  if(priorities.length===0) priorities = gaps.slice(0,3);

  let html = `<div class="masthead"><div class="eyebrow">Assessment Complete</div><h1>Your Role Match Report</h1>
  <p>Scored across ${COMPETENCIES.length} competencies and weighted against ${ROLES.length} role profiles, Intern through CTO. Top match: <b>${topRole.name} (${topRole.score}%)</b>.</p></div>`;

  // Competency scores
  html += `<div class="panel"><h2>Competency Scores</h2><div class="compgrid">`;
  COMPETENCIES.forEach(([id,name])=>{
    const v = compScores[id];
    html += `<div class="comprow"><span class="name">${name}</span><span class="track"><span class="fill" style="width:${v}%"></span></span><span class="val mono">${v}</span></div>`;
  });
  html += `</div></div>`;

  // Role match bars - all roles
  html += `<div class="panel"><h2>Match Score — All ${ROLES.length} Roles</h2>`;
  roleMatches.forEach((r,i)=>{
    html += `<div class="rolebar-row"><span class="rolebar-name">${i+1}. ${r.name}</span><span class="rolebar-track"><span class="rolebar-fill" style="width:${r.score}%"></span></span><span class="rolebar-pct mono">${r.score}%</span></div>`;
  });
  html += `</div>`;

  // Top 5 with explanations
  html += `<div class="panel"><h2>Top 5 Matching Roles — Why</h2>`;
  top5.forEach((r,i)=>{
    const tw = topWeighted(r.id,4);
    const twText = tw.map(t=>`${t.name} (${compScores[t.cid]}%)`).join(', ');
    html += `<div class="rolecard"><div class="rank">MATCH ${i+1} — ${r.score}%</div><h3>${r.name}</h3>
    <p>This role weights <b>${twText}</b> most heavily. Your scores in these areas ${
      tw.every(t=>compScores[t.cid]>=65) ? 'are consistently strong, which is why this role ranks highly.' : 'are mixed — some strong, some worth developing — which shapes the match score.'
    }</p></div>`;
  });
  html += `</div>`;

  // Strengths / Gaps
  html += `<div class="panel"><h2>Strengths</h2><div class="taglist">`;
  strengths.forEach(s=> html += `<span class="tag">${s.name} — ${s.v}%</span>`);
  if(strengths.length===0) html += `<span class="small">No competency scored 75%+. Strength is relative here — see the full competency list above for your highest areas.</span>`;
  html += `</div></div>`;

  html += `<div class="panel"><h2>Gaps</h2><div class="taglist">`;
  gaps.forEach(g=> html += `<span class="tag taggap">${g.name} — ${g.v}%</span>`);
  html += `</div></div>`;

  html += `<div class="panel"><h2>Recommended Learning Priorities</h2><p>Ordered by what most constrains your top-matching roles:</p><ol>`;
  priorities.forEach(p=> html += `<li><b>${p.name}</b> (currently ${p.v}%) — weighted heavily by ${top5.filter(r=>weightFor(r.id,p.id)>=2).map(r=>r.name).slice(0,2).join(', ')||topRole.name}.</li>`);
  html += `</ol></div>`;

  // Companies
  html += `<div class="panel"><h2>Companies Where This Profile Fits</h2>`;
  top5.forEach(r=>{
    html += `<p><b>${r.name}:</b> ${companiesFor(r.tags)}.</p>`;
  });
  html += `</div>`;

  // Titles
  html += `<div class="panel"><h2>Suggested Titles</h2><h3>For LinkedIn</h3><ul>`;
  top5.forEach(r=>{
    const spec = topWeighted(r.id,2).map(t=>t.name).join(' / ');
    html += `<li>${r.name} — focus: ${spec}</li>`;
  });
  html += `</ul><h3>For Resume (role-targeted)</h3><ul>`;
  top5.forEach(r=> html += `<li>${r.name}</li>`);
  html += `</ul></div>`;

  // Career paths
  html += `<div class="panel"><h2>Career Paths — Intern to CTO</h2>
  <p><b>Note:</b> your strongest current fit is <b>${topRole.name}</b>. The paths below show how that can evolve in different company contexts, and where the IC track and the management track diverge — one is not "above" the other, they're different jobs.</p>
  <h3>Enterprise</h3>
  <p><b>IC track:</b> Software Engineering Intern → Junior/Associate Software Engineer → Software Engineer → Senior Software Engineer → Staff Software Engineer → Principal Engineer.</p>
  <p><b>Management track:</b> Senior Software Engineer → Tech Lead → Engineering Manager → Director of Engineering → VP of Engineering → CTO. The IC and management tracks typically diverge around the Senior/Staff level — Staff/Principal is not "the next step after Engineering Manager," it's a parallel ladder.</p>
  <h3>Startup</h3>
  <p>Junior/Associate Software Engineer or Full Stack Engineer → Startup Engineer → Founding Engineer. As the company scales past its first 10-20 engineers, Founding Engineer typically forks into either Engineering Lead → VP of Engineering → CTO (management-leaning) or Staff/Principal Engineer (IC-leaning). At seed/Series A stage, a Founding Engineer often functionally is the CTO before the title catches up.</p>
  <h3>AI-first companies</h3>
  <p>AI Native Software Engineer → Senior AI Native Software Engineer → AI Platform Engineer or AI Applications Engineer, branching into Applied AI Engineer, Machine Learning Engineer, or Research Engineer / ML Scientist if the interest is more model-adjacent than product-adjacent. Leadership track from here runs through Engineering Manager or Engineering Lead into VP of Engineering / CTO at an AI-native company.</p>
  <h3>Product companies</h3>
  <p>Junior/Associate Software Engineer → Full Stack Engineer or Frontend/Backend Engineer → AI Product Engineer → Senior Product Engineer (AI), for those who want to stay close to the user and the roadmap rather than pure infrastructure. Management branch: Engineering Manager → Director of Engineering, partnering closely with product leadership.</p>
  <h3>Consulting / enterprise delivery</h3>
  <p>Software Engineer → Forward Deployed Engineer or AI Solutions Engineer → Senior AI Solutions Engineer → Solutions Architect, for those energized by varied client contexts over deep ownership of one codebase. Leadership track runs Solutions Architect → Director of Engineering (delivery) → VP of Engineering at a consulting or enterprise-software firm.</p>
  <h3>Infrastructure / platform / security track</h3>
  <p>Backend Engineer or Data Engineer → Platform Engineer, Cloud Engineer, DevOps Engineer, or Site Reliability Engineer → Security Engineer or Developer Experience Engineer as a specialization, converging toward Director of Engineering (infrastructure) or VP of Engineering for those who want to lead the org's technical foundation rather than product surface area.</p>
  </div>`;

  document.getElementById('app').style.display='none';
  const resultsEl = document.getElementById('results');
  resultsEl.classList.remove('hidden');
  resultsEl.innerHTML = html;
  window.scrollTo(0,0);
}

/* ---- BOOT ---- */
initCounts();
buildWeightTable();
