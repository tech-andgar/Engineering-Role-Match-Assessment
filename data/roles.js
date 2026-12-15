/* ============================================================
   ROLES & WEIGHTS
   ------------------------------------------------------------
   This is the file you'll edit most often. Two things live here:

   1) ROLES — the list of candidate roles.
      Format: [ "id", "Display Name", ["tag1","tag2"] ]
      - "id" must be unique, lowercase, no spaces (used as a key elsewhere).
      - tags come from: enterprise | product | startup | ai | consulting | infra
        (tags drive the "Companies Where This Profile Fits" section —
        see COMPANY_TEXT below. You can reuse existing tags or add a new
        one, just remember to add matching text to COMPANY_TEXT too.)

   2) OVERRIDES — each role's weight profile across the 39 competencies.
      Scale: 3 = critical, 2 = important, 1 = baseline (default, can be
      omitted), 0 = not relevant to this role.
      Any competency you don't list for a role defaults to weight 1 —
      you only need to list the ones that differ from baseline.
      Competency ids must match data/competencies.js exactly.

   TO ADD A NEW ROLE:
     a) Add a row to ROLES below.
     b) Add a matching entry to OVERRIDES with its weight profile.
     c) That's it — the questionnaire, weight table, and scoring all
        pick it up automatically (nothing else in the app needs editing).

   TO ADJUST AN EXISTING ROLE'S WEIGHTS:
     Just edit its OVERRIDES entry. No other file needs to change.
   ============================================================ */

const ROLES = [
["intern","Software Engineering Intern",["product","enterprise"]],
["junior","Junior / Associate Software Engineer",["product","enterprise"]],
["se","Software Engineer",["product","enterprise"]],
["sse","Senior Software Engineer",["product","enterprise"]],
["staff","Staff Software Engineer",["enterprise","product"]],
["principal","Principal Engineer",["enterprise"]],
["techlead","Tech Lead",["enterprise","product"]],
["englead","Engineering Lead",["enterprise"]],
["em","Engineering Manager",["enterprise","product"]],
["director","Director of Engineering",["enterprise"]],
["vpeng","VP of Engineering",["enterprise","startup"]],
["cto","CTO",["enterprise","startup"]],
["fullstack","Full Stack Engineer",["product","startup"]],
["qa_eng","QA Engineer / SDET",["product","enterprise"]],
["mobile_eng","Mobile Engineer",["product"]],
["frontend_eng","Frontend Engineer",["product"]],
["backend_eng","Backend Engineer",["product","enterprise"]],
["data_eng","Data Engineer",["infra","enterprise"]],
["ainative","AI Native Software Engineer",["ai","startup"]],
["sr_ainative","Senior AI Native Software Engineer",["ai"]],
["aiproduct","AI Product Engineer",["ai","product"]],
["sr_aiproduct","Senior Product Engineer (AI)",["ai","product"]],
["aiapps","AI Applications Engineer",["ai"]],
["aiplatform","AI Platform Engineer",["ai","infra"]],
["aisolutions","AI Solutions Engineer",["consulting","ai"]],
["sr_aisolutions","Senior AI Solutions Engineer",["consulting","ai"]],
["solarch","Solutions Architect",["consulting","enterprise"]],
["fde","Forward Deployed Engineer",["consulting","ai"]],
["founding","Founding Engineer",["startup"]],
["startup_eng","Startup Engineer",["startup"]],
["devex","Developer Experience Engineer",["infra"]],
["platform_eng","Platform Engineer",["infra"]],
["cloud_eng","Cloud Engineer",["infra"]],
["devops_eng","DevOps Engineer",["infra"]],
["sre","Site Reliability Engineer",["infra"]],
["security_eng","Security Engineer",["infra","enterprise"]],
["mle","Machine Learning Engineer",["ai"]],
["applied_ai","Applied AI Engineer",["ai","product"]],
["research_eng","Research Engineer / ML Scientist",["ai"]]
];

const OVERRIDES = {
intern:{prog:3,testing:2,docs:1,ownership:1,security:1,speed:1,arch:0,sysdesign:0,decision:0,leadership:0,mentoring:0,consulting:0,clientcomm:0,business:0,mobile:0,llm:0,rag:0,agents:0,mcp:0,infra:0,cicd:0,monitoring:0,observability:0},
junior:{prog:3,backend:2,frontend:2,testing:2,docs:1,ownership:1,security:1,arch:1,sysdesign:1,decision:1,leadership:0,mentoring:0,consulting:0,business:0,mobile:0},
se:{prog:3,backend:2,frontend:2,api:2,db:2,testing:3,arch:1,sysdesign:1,docs:2,speed:2,mobile:0,llm:0,rag:0,agents:0,mcp:0},
sse:{prog:3,arch:2,sysdesign:2,testing:2,mentoring:2,ownership:2,perf:2,crossfunc:2,backend:2,frontend:2,mobile:0},
staff:{sysdesign:3,arch:3,crossfunc:2,mentoring:2,decision:2,perf:2,innovation:2,ownership:2,business:1},
principal:{arch:3,sysdesign:3,decision:3,leadership:2,innovation:2,business:2,mentoring:2,ownership:2},
techlead:{leadership:3,mentoring:2,crossfunc:2,decision:2,arch:2,ownership:2,speed:2,prog:2},
englead:{leadership:3,mentoring:2,crossfunc:3,decision:2,business:2,ownership:2,sysdesign:1,prog:1},
em:{leadership:3,mentoring:3,crossfunc:2,decision:2,ownership:2,business:1,prog:0,arch:0,sysdesign:0,mobile:0,llm:0,rag:0,agents:0,mcp:0},
director:{leadership:3,business:3,decision:3,crossfunc:2,mentoring:2,ownership:2,arch:1,prog:0,sysdesign:1,mobile:0,llm:0,rag:0,agents:0,mcp:0},
vpeng:{leadership:3,business:3,decision:3,crossfunc:3,innovation:2,ownership:2,mentoring:1,prog:0,arch:0,mobile:0,llm:0,rag:0,agents:0,mcp:0},
cto:{business:3,leadership:3,decision:3,innovation:3,arch:2,sysdesign:2,crossfunc:2,ownership:2,consulting:1,startup:2,prog:0,mobile:0},
fullstack:{backend:2,frontend:2,api:2,db:2,speed:2,prog:2,mobile:0},
qa_eng:{testing:3,prog:2,api:2,cicd:2,security:1,docs:1,mobile:0,llm:0,rag:0,agents:0,mcp:0,business:0},
mobile_eng:{mobile:3,frontend:2,ux:2,perf:2,api:2,backend:0,llm:0,rag:0},
frontend_eng:{frontend:3,ux:2,perf:2,prog:2,backend:0,mobile:0,llm:0,rag:0,agents:0,mcp:0},
backend_eng:{backend:3,db:2,api:2,security:2,perf:2,frontend:0,mobile:0,llm:0,rag:0},
data_eng:{db:3,cloud:2,infra:2,prog:2,arch:2,testing:1,security:1,mobile:0,frontend:0,llm:0,rag:0,agents:0,mcp:0,ux:0,discovery:0,clientcomm:0},
ainative:{aidev:3,prog:2,llm:2,prompt:2,speed:2,testing:1,mobile:0},
sr_ainative:{aidev:3,llm:3,arch:2,mentoring:2,prompt:2,agents:1,mobile:0},
aiproduct:{product:3,llm:2,prompt:2,ux:2,discovery:2,business:1,mobile:0},
sr_aiproduct:{product:3,llm:2,leadership:2,business:2,ownership:2,mentoring:1,mobile:0},
aiapps:{llm:3,rag:2,agents:2,mcp:2,prompt:2,aidev:2,mobile:0},
aiplatform:{agents:2,mcp:3,infra:2,cloud:2,arch:2,sysdesign:2,mobile:0},
aisolutions:{consulting:3,clientcomm:2,llm:2,requirements:2,discovery:2,mobile:0},
sr_aisolutions:{consulting:3,clientcomm:3,leadership:2,business:2,llm:2,decision:2,mobile:0},
solarch:{arch:3,sysdesign:3,consulting:2,clientcomm:2,business:2,requirements:2},
fde:{clientcomm:3,discovery:3,requirements:2,speed:2,consulting:2,ownership:2},
founding:{startup:3,ownership:3,speed:3,innovation:2,prog:2,business:2,decision:2},
startup_eng:{startup:3,speed:2,ownership:2,prog:2,business:1},
devex:{infra:2,cicd:3,docs:3,monitoring:2,crossfunc:2,prog:1,llm:0,rag:0,agents:0,mcp:0,mobile:0},
platform_eng:{infra:3,cloud:2,cicd:2,observability:2,devops:2,arch:2,llm:0,rag:0,agents:0,mcp:0,mobile:0},
cloud_eng:{cloud:3,infra:2,security:2,devops:2,monitoring:1,llm:0,rag:0,agents:0,mcp:0,mobile:0},
devops_eng:{devops:3,cicd:3,monitoring:2,observability:2,infra:2,aidev:0,llm:0,rag:0,agents:0,mcp:0,mobile:0},
sre:{devops:3,monitoring:3,observability:3,infra:2,cicd:2,decision:2,ownership:2,perf:2,cloud:2,mobile:0,llm:0,rag:0,agents:0,mcp:0,frontend:0},
security_eng:{security:3,infra:2,cloud:2,arch:2,devops:1,testing:1,decision:2,mobile:0,llm:0,rag:0,agents:0,mcp:0,frontend:0},
mle:{aidev:2,llm:2,perf:2,arch:2,prog:2,sysdesign:1,mobile:0,clientcomm:0},
applied_ai:{llm:3,prompt:2,rag:2,agents:2,product:2,business:1,mobile:0},
research_eng:{aidev:2,llm:3,prog:3,perf:2,arch:2,innovation:3,sysdesign:1,mobile:0,clientcomm:0,discovery:0,consulting:0}
};

function weightFor(role, comp){
  const o = OVERRIDES[role];
  if(o && (comp in o)) return o[comp];
  return 1;
}

/* Text shown in "Companies Where This Profile Fits", keyed by the tags
   used in ROLES above. Add a new key here if you introduce a new tag. */
const COMPANY_TEXT = {
  enterprise:"large-scale tech companies and scaled infra/fintech orgs (e.g. Google, Microsoft, Amazon, Stripe, Datadog)",
  product:"product-led companies with strong engineering craft (e.g. Figma, Linear, Notion)",
  startup:"early-stage venture-backed startups, pre-seed through Series B",
  ai:"AI-first companies and AI product teams (e.g. Anthropic, OpenAI, AI-native startups, AI feature teams inside larger companies)",
  consulting:"enterprise AI/software vendors with forward-deployed or solutions teams (e.g. Palantir-style delivery orgs, enterprise consultancies, systems integrators)",
  infra:"infrastructure and developer-tooling companies (e.g. HashiCorp, Datadog, cloud providers, internal platform teams)"
};
