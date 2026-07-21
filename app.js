const agents=[
['Strategy','Enterprise Strategy Agent','Connects objectives, capabilities, investments and measurable outcomes.','L1 Assistant','Portfolio data','Executive approval','Strategic alignment'],
['Architecture','Architecture Decision Agent','Structures trade-offs, ADRs, dependencies, risks and target states.','L2 Copilot','Repository + standards','Architect approval','Decision quality'],
['Engineering','Software Engineering Agent','Produces bounded code changes with tests and provenance.','L2 Copilot','Branch-scoped tools','Peer review','Lead time'],
['Security','Application Security Agent','Triages SAST, SCA, API and IaC findings with evidence.','L2 Copilot','Security results','AppSec approval','Remediation time'],
['Security','SOC Investigation Agent','Correlates telemetry and proposes grounded investigation actions.','L2 Copilot','Read-only SIEM','Analyst approval','Triage time'],
['Governance','AI Governance Agent','Classifies AI risk, assigns controls and assembles evidence.','L2 Copilot','Governance records','Risk-owner approval','Control coverage'],
['Cloud','Cloud Operations Agent','Detects drift and proposes reversible remediation.','L3 Operator','Scoped cloud APIs','Change policy','Reliability'],
['Delivery','Release Management Agent','Validates evidence, policy gates and rollout readiness.','L3 Operator','Pipeline metadata','Release approval','Change success'],
['Reliability','SRE Agent','Analyzes SLOs, incidents, capacity and recovery options.','L2 Copilot','Telemetry','Service-owner approval','SLO attainment'],
['Finance','FinOps Agent','Allocates AI/cloud cost and recommends governed optimization.','L2 Copilot','Billing data','Budget-owner approval','Unit economics'],
['Data','Data Governance Agent','Applies classification, lineage, retention and access policy.','L2 Copilot','Catalog metadata','Data-owner approval','Data compliance'],
['Risk','Third-Party AI Risk Agent','Assesses vendors, models, dependencies and contractual controls.','L1 Assistant','Vendor evidence','Risk committee','Residual risk']
];
const domains=['All',...new Set(agents.map(a=>a[0]))],filters=document.querySelector('#filters'),cards=document.querySelector('#cards'),inspector=document.querySelector('#inspector');
function inspect(a,i){document.querySelectorAll('.agent').forEach((x,n)=>x.classList.toggle('active',n===i));inspector.innerHTML=`<p class="level">${a[3]}</p><h3>${a[1]}</h3><p>${a[2]}</p><dl><div><dt>Permitted tools</dt><dd>${a[4]}</dd></div><div><dt>Human boundary</dt><dd>${a[5]}</dd></div><div><dt>Primary KPI</dt><dd>${a[6]}</dd></div><div><dt>Required evidence</dt><dd>Identity, authorization, evaluation, decision and action records.</dd></div></dl>`}
function render(domain='All'){document.querySelectorAll('#filters button').forEach(b=>b.classList.toggle('active',b.textContent===domain));const list=agents.filter(a=>domain==='All'||a[0]===domain);cards.innerHTML=list.map((a,i)=>`<button class="agent" data-i="${i}"><small>${a[0]}</small><b>${a[1]}</b><p>${a[2]}</p><span>${a[3]}</span></button>`).join('');cards.querySelectorAll('.agent').forEach(b=>b.onclick=()=>inspect(list[+b.dataset.i],+b.dataset.i));inspect(list[0],0)}
domains.forEach(d=>{const b=document.createElement('button');b.textContent=d;b.onclick=()=>render(d);filters.appendChild(b)});render();
