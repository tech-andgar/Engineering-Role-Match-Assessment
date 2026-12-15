/* ============================================================
   COMPETENCIES & QUESTIONS
   ------------------------------------------------------------
   COMPETENCIES: the 39 skill/trait areas being assessed.
     Format: ["id","Display Name"]
     "id" must be unique, lowercase, no spaces — it's the key used
     everywhere else (QUESTIONS below, and OVERRIDES in roles.js).

   QUESTIONS: exactly 3 questions per competency id, each one of:
     {t:"mcq", q:`question text`, o:[[`option text`,score], ...]}
     {t:"lk",  q:`statement text`}                 // Likert 1–5, score = value clicked
     {t:"sc",  q:`scenario text`, o:[[`option text`,score], ...]}
     - score is 1–5 (5 = strongest signal for the competency).
     - mcq/sc options: list 3–5, ordered any way you like.

   TO ADD A NEW COMPETENCY:
     a) Add ["id","Name"] to COMPETENCIES.
     b) Add QUESTIONS[id] = [ {...}, {...}, {...} ]  (exactly 3 entries).
     c) In data/roles.js, add a weight for this id to any role where it
        should NOT default to 1 (baseline).
     No other file needs to change — the weight table, questionnaire,
     and scoring all read these arrays directly.

   TO EDIT A QUESTION: find it by competency id below and change the
   text/options/scores in place. Nothing else references question text.
   ============================================================ */


/* ============================= DATA ============================= */
const COMPETENCIES = [
["prog","Programming"],["backend","Backend Development"],["frontend","Frontend Development"],
["mobile","Mobile Development"],["api","APIs"],["db","Databases"],["cloud","Cloud"],
["devops","DevOps"],["testing","Testing"],["arch","Architecture"],["sysdesign","System Design"],
["security","Security"],["perf","Performance Optimization"],["aidev","AI-assisted Development"],
["llm","LLM Integration"],["prompt","Prompt Engineering"],["agents","AI Agents"],["rag","RAG"],
["mcp","MCP / Tool Calling"],["product","Product Thinking"],["ux","UX Awareness"],
["discovery","Customer Discovery"],["requirements","Requirements Gathering"],
["clientcomm","Client Communication"],["consulting","Technical Consulting"],["leadership","Leadership"],
["mentoring","Mentoring"],["crossfunc","Cross-functional Collaboration"],["ownership","Ownership"],
["decision","Decision Making"],["business","Business Understanding"],["startup","Startup Mindset"],
["innovation","Innovation"],["speed","Delivery Speed"],["docs","Documentation"],
["infra","Infrastructure"],["cicd","CI/CD"],["monitoring","Monitoring"],["observability","Observability"]
];

const QUESTIONS = {
prog:[
 {t:"mcq",q:`When you hit a production bug you can't immediately reproduce, your first move is to:`,o:[[`Add logging/tracing and wait for it to recur`,5],[`Read the code and reason about likely causes`,4],[`Ask whoever last touched that code`,3],[`Roll back the last deploy to be safe`,2]]},
 {t:"lk",q:`I can comfortably write correct, idiomatic code in more than one programming language.`},
 {t:"sc",q:`You're asked to build a feature in a language you've never used professionally. You:`,o:[[`Study its idioms first, then build incrementally with tests`,5],[`Port your usual patterns from another language directly`,3],[`Pair with someone who knows the language`,4],[`Suggest someone else take it instead`,1]]}
],
backend:[
 {t:"mcq",q:`Your default approach to structuring a new backend service is:`,o:[[`Whatever ships a working endpoint fastest`,3],[`A layered structure sized to the actual problem`,5],[`Full hexagonal/clean architecture regardless of scope`,3],[`Copy the structure of the last project`,2]]},
 {t:"lk",q:`I'm comfortable designing and implementing services that handle real production traffic.`},
 {t:"sc",q:`A backend endpoint is timing out under load. You:`,o:[[`Profile first to find the actual bottleneck`,5],[`Add caching everywhere as a precaution`,2],[`Scale up the instance size`,3],[`Rewrite it in a faster language`,1]]}
],
frontend:[
 {t:"mcq",q:`When state gets complex in a UI you're building, you:`,o:[[`Reach for a state library immediately`,2],[`Evaluate whether local state is enough first`,5],[`Put everything in global state to be safe`,1],[`Ask design for a simpler flow instead`,3]]},
 {t:"lk",q:`I can build accessible, responsive UI components without a design system doing all the work.`},
 {t:"sc",q:`A stakeholder wants a UI in 2 days that would normally take a week done "properly." You:`,o:[[`Scope down to the MVP flow and cut non-essential polish`,5],[`Refuse and insist on the full timeline`,2],[`Build the full version anyway, working overtime`,2],[`Ship something rough with no communication about tradeoffs`,1]]}
],
mobile:[
 {t:"mcq",q:`For a new mobile app with a small team, you'd lean toward:`,o:[[`Cross-platform (React Native/Flutter) to move fast on one codebase`,5],[`Separate native iOS and Android for best performance`,3],[`Whichever the team already knows best`,4],[`A mobile web app to avoid app stores entirely`,3]]},
 {t:"lk",q:`I'm comfortable with mobile-specific constraints: offline state, battery, app store review, push notifications.`},
 {t:"sc",q:`Users report the app is slow on older Android devices but fine on newer ones. You:`,o:[[`Profile on an actual low-end device, not just the emulator`,5],[`Assume it's a memory leak and start refactoring`,2],[`Tell users to upgrade their device`,1],[`Reduce animations and re-test on the low-end device`,4]]}
],
api:[
 {t:"mcq",q:`When designing a public API, your top priority is:`,o:[[`Consistency and predictability for consumers`,5],[`Maximum flexibility, exposing every internal option`,2],[`Matching exactly what the frontend needs today`,3],[`Following REST purism strictly regardless of use case`,2]]},
 {t:"lk",q:`I think carefully about versioning, backward compatibility, and error contracts when designing APIs.`},
 {t:"sc",q:`Two internal teams need slightly different shapes of the same data. You:`,o:[[`Design one flexible endpoint with field selection`,5],[`Build two separate endpoints`,3],[`Make one team adapt the other's shape client-side`,3],[`Expose the raw database schema and let them figure it out`,1]]}
],
db:[
 {t:"mcq",q:`Choosing a database for a new product with unclear future scale, you:`,o:[[`Pick something well-understood and simple to start (e.g. Postgres)`,5],[`Pick whatever is most horizontally scalable up front`,2],[`Use multiple specialized databases from day one`,2],[`Use whatever's trendiest`,1]]},
 {t:"lk",q:`I can design a normalized schema and know when to intentionally denormalize for performance.`},
 {t:"sc",q:`A query that used to be fast is now slow as data has grown. You:`,o:[[`Check the query plan and consider indexing`,5],[`Add more application-level caching`,3],[`Move to a NoSQL database`,1],[`Restart the database server`,1]]}
],
cloud:[
 {t:"mcq",q:`For a small team's first production deployment, you'd choose:`,o:[[`A managed PaaS to minimize ops burden`,5],[`A self-managed Kubernetes cluster from day one`,2],[`Raw VMs configured by hand`,2],[`Whatever the biggest cloud provider markets hardest`,2]]},
 {t:"lk",q:`I understand the cost, security, and reliability tradeoffs of the cloud services I use.`},
 {t:"sc",q:`Your cloud bill has doubled month over month with no proportional user growth. You:`,o:[[`Audit usage per service to find the driver before acting`,5],[`Set a hard spending cap immediately`,3],[`Migrate everything to a cheaper provider`,2],[`Ignore it since revenue is growing too`,1]]}
],
devops:[
 {t:"mcq",q:`Your view on deployment frequency is:`,o:[[`Small, frequent deploys reduce risk`,5],[`Batch changes into larger, less frequent releases`,2],[`Deploy only with manager approval each time`,2],[`Deploy whenever, without much process`,1]]},
 {t:"lk",q:`I'm comfortable owning a service from code to production, not just writing the code.`},
 {t:"sc",q:`A deploy just broke production. You:`,o:[[`Roll back immediately, then investigate root cause`,5],[`Debug live in production to fix forward quickly`,3],[`Wait to see if it self-resolves`,1],[`Point out whose review approved it`,1]]}
],
testing:[
 {t:"mcq",q:`Your default testing strategy for a new feature is:`,o:[[`Tests sized to risk: heavier on core logic, lighter on glue code`,5],[`100% coverage on everything, no exceptions`,3],[`Manual testing only`,1],[`Whatever tests fit if there's time left over`,2]]},
 {t:"lk",q:`I write tests as part of my normal development process, not as an afterthought.`},
 {t:"sc",q:`You're under deadline pressure and tempted to skip tests for a risky change. You:`,o:[[`Write the tests, negotiating the deadline if needed`,5],[`Write tests only for the highest-risk path, skip the rest for now`,4],[`Refuse to ship without full coverage`,2],[`Skip tests entirely to hit the deadline`,1]]}
],
arch:[
 {t:"mcq",q:`Starting a brand-new product with unknown market fit, the right architecture is usually:`,o:[[`The simplest thing that lets you learn fast and change direction`,5],[`A microservices architecture to scale from day one`,1],[`Whatever your last successful company used`,2],[`Fully event-driven with a message bus from the start`,1]]},
 {t:"lk",q:`I can justify an architecture decision in terms of business stage, not just technical elegance.`},
 {t:"sc",q:`A team wants to migrate a working monolith to microservices "for scalability" with no current scale problem. You:`,o:[[`Ask what specific problem this solves before committing months of work`,5],[`Support it since microservices are best practice`,1],[`Refuse outright without discussion`,2],[`Go along with it to avoid conflict`,1]]}
],
sysdesign:[
 {t:"mcq",q:`Given a system design prompt with no stated scale, your first question is:`,o:[[`How many users/requests, and what's the growth expectation?`,5],[`Assume massive scale and design for it`,2],[`Assume it's small and skip discussing scale`,2],[`Pick a generic answer that could scale to anything`,2]]},
 {t:"lk",q:`I can design a system end-to-end (data flow, storage, failure modes) appropriate to its actual requirements.`},
 {t:"sc",q:`You're designing for occasional traffic spikes 10x normal, a few hours a year. You:`,o:[[`Design for elastic/auto-scaling capacity for those windows only`,5],[`Permanently provision for peak capacity`,2],[`Ignore the spikes and let it degrade`,1],[`Say the spikes aren't your problem`,1]]}
],
security:[
 {t:"mcq",q:`When handling user-submitted data, your default is:`,o:[[`Validate and sanitize at the boundary, never trust client input`,5],[`Trust the frontend validation is enough`,1],[`Validate only if a security review flags it`,2],[`Add validation later if there's time`,2]]},
 {t:"lk",q:`I think about authentication, authorization, and data exposure by default, not just when asked.`},
 {t:"sc",q:`You find an API endpoint leaking slightly more user data than it should, no known exploit yet. You:`,o:[[`Fix it promptly and flag it, even without a known exploit`,5],[`Leave it since nobody's found it yet`,1],[`Note it for "someday" cleanup`,2],[`Fix it silently without telling anyone`,3]]}
],
perf:[
 {t:"mcq",q:`Your approach to performance work is:`,o:[[`Measure first, optimize the actual bottleneck`,5],[`Optimize everything that looks inefficient on read`,2],[`Only optimize when a user complains`,3],[`Avoid it; hardware is cheap`,1]]},
 {t:"lk",q:`I can use profiling tools to find real bottlenecks rather than guessing.`},
 {t:"sc",q:`A page loads slowly. You:`,o:[[`Profile network, render, and query time to isolate the cause`,5],[`Add a loading spinner and call it done`,1],[`Assume it's the database and add an index somewhere`,2],[`Rewrite the whole page from scratch`,2]]}
],
aidev:[
 {t:"mcq",q:`Your typical use of AI coding tools (Claude, Copilot, etc.) is:`,o:[[`A collaborator I direct, review, and edit critically`,5],[`Autocomplete for boilerplate only`,4],[`I paste its output directly without review`,1],[`I avoid AI tools to keep skills sharp`,2]]},
 {t:"lk",q:`I can tell when AI-generated code is subtly wrong and fix it, rather than trusting it blindly.`},
 {t:"sc",q:`An AI assistant suggests a large unrequested refactor alongside the fix you wanted. You:`,o:[[`Take the specific fix, review the rest before accepting anything else`,5],[`Accept the whole suggestion to save time`,1],[`Reject everything and write it by hand`,3],[`Accept it without reading, then debug later`,1]]}
],
llm:[
 {t:"mcq",q:`Integrating an LLM into a product feature, your first concern is:`,o:[[`Defining success criteria and failure modes for the specific task`,5],[`Picking the biggest/most capable model available`,2],[`Getting a demo working, tuning nothing else`,2],[`Making sure it never says anything wrong, at any cost`,3]]},
 {t:"lk",q:`I understand tradeoffs between model choice, latency, cost, and output quality for a given use case.`},
 {t:"sc",q:`An LLM feature works great in testing but is inconsistent in production. You:`,o:[[`Add structured output constraints and log real failures to iterate`,5],[`Increase the temperature to add variety`,1],[`Swap to a bigger model and hope it helps`,2],[`Ship it as-is; some inconsistency is expected`,2]]}
],
prompt:[
 {t:"mcq",q:`When a prompt isn't producing reliable output, you:`,o:[[`Break the task into smaller steps and test each in isolation`,5],[`Add more adjectives like "please be accurate"`,1],[`Increase the max token limit`,1],[`Switch models without changing the prompt`,2]]},
 {t:"lk",q:`I can design prompts with clear structure, examples, and constraints rather than open-ended asks.`},
 {t:"sc",q:`You need consistent, structured (e.g. JSON) output from an LLM for a downstream system. You:`,o:[[`Use schema-constrained/structured output and validate the result`,5],[`Ask nicely for JSON in the prompt and hope`,2],[`Parse whatever comes back with regex`,2],[`Avoid structured tasks with LLMs altogether`,1]]}
],
agents:[
 {t:"mcq",q:`Designing an autonomous agent that takes actions, your top concern is:`,o:[[`Bounding what it can do and adding checkpoints for risky actions`,5],[`Giving it maximum autonomy to be more useful`,2],[`Making sure it responds fast; correctness is secondary`,1],[`Avoiding agents entirely, they're too risky`,2]]},
 {t:"lk",q:`I understand the difference between a simple prompt-response loop and a true multi-step agent with tools and state.`},
 {t:"sc",q:`An agent you built starts looping, repeating the same failed action. You:`,o:[[`Add loop/retry limits and failure-escalation logic`,5],[`Let it keep retrying, it'll figure it out`,1],[`Manually intervene every time it happens`,3],[`Remove the agent's tools to stop the behavior`,2]]}
],
rag:[
 {t:"mcq",q:`For a RAG system giving wrong answers, your first suspicion is:`,o:[[`Retrieval quality (chunking, embeddings, relevance) before the model itself`,5],[`The model is just not smart enough`,2],[`Not enough documents were provided`,3],[`Prompt wording alone`,2]]},
 {t:"lk",q:`I understand chunking, embedding, and retrieval-ranking tradeoffs, not just "plug docs into a vector DB."`},
 {t:"sc",q:`Users ask questions outside your RAG system's knowledge base, and it confidently hallucinates. You:`,o:[[`Add retrieval-confidence thresholds and an explicit "I don't know" path`,5],[`Add a disclaimer and ship as-is`,2],[`Expand the knowledge base only, no other changes`,3],[`Reduce the model's creativity setting`,2]]}
],
mcp:[
 {t:"mcq",q:`Giving a model access to tools/functions, you:`,o:[[`Scope each tool narrowly with clear inputs/outputs and permissions`,5],[`Expose one big generic "do anything" tool for flexibility`,1],[`Give it every internal API available`,1],[`Avoid tool use, keep it text-only`,2]]},
 {t:"lk",q:`I'm comfortable designing and debugging tool-calling flows, including malformed or unexpected calls.`},
 {t:"sc",q:`A model keeps calling the wrong tool for a task. You:`,o:[[`Improve tool names/descriptions and add disambiguating examples`,5],[`Add a warning in the system prompt only`,2],[`Remove the ambiguous tool entirely`,3],[`Switch to a different model without investigating`,2]]}
],
product:[
 {t:"mcq",q:`Before building a requested feature, you usually:`,o:[[`Ask what user problem it solves and if there's a simpler solution`,5],[`Build exactly what was specified, no questions asked`,2],[`Build the most technically interesting version`,1],[`Wait for a formal spec before starting anything`,2]]},
 {t:"lk",q:`I regularly think about whether what I'm building actually moves a business or user metric.`},
 {t:"sc",q:`A requested feature technically works but won't solve the user's underlying problem. You:`,o:[[`Raise it with whoever requested it before building further`,5],[`Build it as specified anyway, not your call`,2],[`Silently build what you think is better instead`,2],[`Say nothing and hope it works out`,1]]}
],
ux:[
 {t:"mcq",q:`When a design has a confusing or inconsistent flow, you:`,o:[[`Flag it and propose an alternative, even if not your role`,5],[`Build it exactly as designed regardless`,2],[`Silently make your own UX call without telling design`,2],[`Assume design knows best and never question it`,2]]},
 {t:"lk",q:`I consider error states, empty states, and edge cases as part of the UX, not just the happy path.`},
 {t:"sc",q:`A feature works correctly but users keep making mistakes using it. You:`,o:[[`Investigate the interaction pattern causing confusion, not just patch symptoms`,5],[`Add a help tooltip and move on`,3],[`Assume users need training, not a UX fix`,1],[`Ignore it since it "technically works"`,1]]}
],
discovery:[
 {t:"mcq",q:`Gathering input from customers about a new feature, you prefer:`,o:[[`Watching them work / open-ended questions about their workflow`,5],[`Asking them to rate a list of feature ideas 1-5`,3],[`Building it first, then seeing if anyone uses it`,2],[`Skipping discovery and trusting your own judgment`,1]]},
 {t:"lk",q:`I'm comfortable directly talking to customers or users to understand real needs, not just relaying specs.`},
 {t:"sc",q:`A customer asks for a specific feature by name. You:`,o:[[`Ask what problem prompted the request before agreeing to build it`,5],[`Build exactly what they named immediately`,2],[`Tell them no without exploring why`,1],[`Ignore the request until it's asked again`,1]]}
],
requirements:[
 {t:"mcq",q:`Given a vague request ("make it faster"), you:`,o:[[`Ask for specifics: faster where, by how much, measured how`,5],[`Guess at what "faster" means and start optimizing`,2],[`Wait for someone else to clarify it`,2],[`Optimize everything you can find`,2]]},
 {t:"lk",q:`I can turn an ambiguous stakeholder ask into a clear, scoped set of requirements before writing code.`},
 {t:"sc",q:`Two stakeholders give you contradictory requirements for the same feature. You:`,o:[[`Get them in the same conversation to resolve the conflict directly`,5],[`Pick whichever stakeholder is more senior`,3],[`Build both versions and let them choose later`,2],[`Guess which one is "right"`,1]]}
],
clientcomm:[
 {t:"mcq",q:`When a client-facing project is going to miss its deadline, you:`,o:[[`Communicate early with the reason and a revised plan`,5],[`Wait until the deadline to explain what happened`,1],[`Say nothing and hope it's not noticed`,1],[`Blame external factors without a plan forward`,2]]},
 {t:"lk",q:`I'm comfortable explaining technical tradeoffs to a non-technical audience without jargon.`},
 {t:"sc",q:`A client asks for something technically unreasonable in the given timeframe. You:`,o:[[`Explain the tradeoff clearly and offer realistic alternatives`,5],[`Say yes to keep them happy, sort it out later`,1],[`Say no with no further explanation`,2],[`Escalate immediately without trying to resolve it yourself`,2]]}
],
consulting:[
 {t:"mcq",q:`A client's team disagrees internally about the right technical approach. You:`,o:[[`Understand each side's constraints, then recommend based on their actual context`,5],[`Recommend whatever you'd personally choose regardless of context`,2],[`Stay neutral and let them decide without input`,2],[`Side with whoever hired you`,1]]},
 {t:"lk",q:`I can walk into an unfamiliar codebase/organization and give a credible recommendation within days, not months.`},
 {t:"sc",q:`You're brought in to advise on a struggling project and the root cause is organizational, not technical. You:`,o:[[`Say so directly, with evidence, even if uncomfortable`,5],[`Focus only on technical fixes to avoid politics`,2],[`Say nothing about the org issue`,1],[`Blame the previous team without offering solutions`,1]]}
],
leadership:[
 {t:"mcq",q:`When a project you're leading is behind schedule, you:`,o:[[`Reassess scope and priorities transparently with the team`,5],[`Push the team to work longer hours`,2],[`Wait quietly and hope it resolves itself`,1],[`Take over all the work yourself`,2]]},
 {t:"lk",q:`People on my team come to me for direction during ambiguity, not just for code review.`},
 {t:"sc",q:`Two engineers on your team disagree strongly on a technical approach. You:`,o:[[`Facilitate a decision with clear criteria, then commit as a team`,5],[`Pick a side based on who you like more`,1],[`Let them argue it out indefinitely`,1],[`Decide alone without hearing them out`,2]]}
],
mentoring:[
 {t:"mcq",q:`When a junior engineer submits a flawed PR, you:`,o:[[`Explain the "why" behind the feedback, not just the fix`,5],[`Fix it yourself and merge it`,1],[`Reject it with minimal explanation`,1],[`Approve it to avoid discouraging them`,1]]},
 {t:"lk",q:`I actively invest time helping less experienced engineers grow, even when it slows me down short-term.`},
 {t:"sc",q:`A mentee keeps making the same mistake despite feedback. You:`,o:[[`Adjust your teaching approach and dig into why it's not landing`,5],[`Just keep repeating the same feedback`,2],[`Stop giving them meaningful work`,1],[`Do the work for them going forward`,1]]}
],
crossfunc:[
 {t:"mcq",q:`When product, design, and engineering disagree on priority, you:`,o:[[`Bring data/tradeoffs to a joint conversation to align`,5],[`Push engineering's view regardless of the others`,2],[`Avoid the conflict and do your own thing`,1],[`Default to whoever asked most recently`,2]]},
 {t:"lk",q:`I proactively loop in other functions (design, product, support) rather than working in isolation.`},
 {t:"sc",q:`Support is getting repeated tickets about a bug engineering has deprioritized. You:`,o:[[`Bring the support data into the prioritization conversation directly`,5],[`Ignore it, that's not your queue`,1],[`Fix it silently without telling anyone it was deprioritized`,3],[`Tell support to stop escalating`,1]]}
],
ownership:[
 {t:"mcq",q:`A bug you shipped causes a production incident. You:`,o:[[`Own it, fix it, and share a clear postmortem`,5],[`Wait to see if anyone notices`,1],[`Explain why it wasn't really your fault`,1],[`Fix it quietly without telling anyone`,2]]},
 {t:"lk",q:`I follow through on things I start, even after the interesting part is done.`},
 {t:"sc",q:`You notice a problem in code you don't own and nobody asked you to look at. You:`,o:[[`Raise it and offer to help fix it`,5],[`Ignore it, it's not my area`,1],[`Fix it without telling the owning team`,2],[`Complain about it without acting`,1]]}
],
decision:[
 {t:"mcq",q:`Facing a decision with incomplete information under time pressure, you:`,o:[[`Make the best call with available data and revisit as new info arrives`,5],[`Wait for complete certainty before deciding`,1],[`Flip a coin, mentally, and move on`,2],[`Escalate every decision to avoid being wrong`,2]]},
 {t:"lk",q:`I'm comfortable making a call and being accountable for it, rather than deferring every decision upward.`},
 {t:"sc",q:`You must choose between a fast, imperfect solution and a slow, thorough one, with no guidance from above. You:`,o:[[`Weigh the cost of being wrong vs. the cost of delay, then decide`,5],[`Always choose thorough, regardless of context`,2],[`Always choose fast, regardless of context`,2],[`Ask someone else to decide for you`,1]]}
],
business:[
 {t:"mcq",q:`When prioritizing your backlog, you weigh:`,o:[[`Expected business/user impact alongside technical cost`,5],[`Only technical interest/difficulty`,1],[`Only what's asked first, in order received`,2],[`Whatever is easiest to build`,2]]},
 {t:"lk",q:`I understand how the product I work on makes money or creates value for the business.`},
 {t:"sc",q:`You're asked to build a feature that's technically elegant but you suspect has low business value. You:`,o:[[`Ask about expected impact before investing significant time`,5],[`Build it anyway without question`,2],[`Refuse outright without discussion`,2],[`Build a different feature instead without telling anyone`,1]]}
],
startup:[
 {t:"mcq",q:`Given a 0-to-1 product with no existing users, your instinct is:`,o:[[`Ship the smallest thing that tests the core hypothesis`,5],[`Build the "right" full architecture before launching anything`,1],[`Wait for more certainty before building`,1],[`Copy a competitor's full feature set immediately`,2]]},
 {t:"lk",q:`I'm energized by ambiguity and undefined problems more than by well-specified tickets.`},
 {t:"sc",q:`You're the only engineer and the founder wants a demo for investors in one week. You:`,o:[[`Scope ruthlessly to what proves the core value prop`,5],[`Try to build the full vision in a week`,1],[`Say it's impossible and refuse`,1],[`Build something unrelated but impressive-looking`,1]]}
],
innovation:[
 {t:"mcq",q:`When an existing solution to a problem is "good enough," you:`,o:[[`Consider improving it only if the upside clearly justifies the cost`,5],[`Always look for a novel approach regardless of cost`,2],[`Never revisit solved problems`,2],[`Rebuild it from scratch for fun`,1]]},
 {t:"lk",q:`I regularly propose new approaches rather than just executing on existing plans.`},
 {t:"sc",q:`You spot a way to solve a recurring problem with a technique nobody on the team has tried. You:`,o:[[`Prototype it small-scale to validate before proposing a full rollout`,5],[`Roll it out to production immediately without validation`,1],[`Keep it to yourself since it's unproven`,2],[`Propose it but never actually try it`,2]]}
],
speed:[
 {t:"mcq",q:`Your default pace on a well-understood task is:`,o:[[`Fast, with tests, cutting only true non-essentials`,5],[`As fast as possible, skipping tests and review`,1],[`Deliberately slow to ensure perfection`,2],[`Whatever pace, speed isn't something I optimize for`,2]]},
 {t:"lk",q:`I regularly ship working increments rather than waiting to deliver something "complete."`},
 {t:"sc",q:`You could ship a good-enough version today or a polished version in a week, no critical difference to the user. You:`,o:[[`Ship today, iterate based on real feedback`,5],[`Always wait for the polished version`,2],[`Ship today and never revisit it`,2],[`Ask for more time regardless of the tradeoff`,1]]}
],
docs:[
 {t:"mcq",q:`After building a non-obvious system, you:`,o:[[`Write concise docs covering the "why," not just the "what"`,5],[`Rely on the code being "self-documenting"`,2],[`Write exhaustive docs on everything, including the obvious`,3],[`Skip documentation unless required`,1]]},
 {t:"lk",q:`I keep documentation up to date as systems change, not just at initial launch.`},
 {t:"sc",q:`You're the only one who understands a critical system and you're going on leave soon. You:`,o:[[`Proactively document it and walk someone through it before leaving`,5],[`Assume it'll be fine, nobody's touched it in months`,1],[`Leave a single-line comment and hope for the best`,2],[`Wait to be asked before doing anything`,2]]}
],
infra:[
 {t:"mcq",q:`Your philosophy on infrastructure-as-code is:`,o:[[`Version-controlled and reproducible, even for small projects`,5],[`Manual configuration is fine if it's documented`,2],[`Not necessary until the team is much bigger`,2],[`Unnecessary overhead always`,1]]},
 {t:"lk",q:`I'm comfortable provisioning and managing the infrastructure my code runs on, not just writing application code.`},
 {t:"sc",q:`A production environment configuration only exists in one engineer's head. You:`,o:[[`Push to codify it (IaC) before it becomes a bigger risk`,5],[`Leave it, it's worked so far`,1],[`Document it in a wiki page and consider it solved`,3],[`Wait until it causes an incident to address it`,1]]}
],
cicd:[
 {t:"mcq",q:`Your view on a broken CI pipeline is:`,o:[[`Fix it immediately, a broken pipeline blocks everyone`,5],[`Ignore it if you can deploy manually`,1],[`Wait for someone else to notice`,1],[`Disable the failing check to unblock yourself`,1]]},
 {t:"lk",q:`I invest in automating repetitive build/test/deploy steps rather than doing them manually each time.`},
 {t:"sc",q:`Your deploy process involves several manual, error-prone steps. You:`,o:[[`Automate the highest-risk manual steps first`,5],[`Leave it, it works when done carefully`,1],[`Write a checklist instead of automating`,3],[`Automate everything at once regardless of risk/effort`,2]]}
],
monitoring:[
 {t:"mcq",q:`For a new service going to production, your monitoring plan is:`,o:[[`Key metrics and alerts defined before launch, not after an incident`,5],[`Add monitoring only after something breaks`,1],[`Rely on users to report issues`,1],[`Monitor everything possible with no prioritization`,2]]},
 {t:"lk",q:`I set up alerts and dashboards for systems I own, rather than relying on others to notice problems.`},
 {t:"sc",q:`A non-critical, low-impact alert fires repeatedly at 2am. You:`,o:[[`Tune the alert threshold/severity so it stops crying wolf`,5],[`Address it in the morning each time without changing the alert`,3],[`Ignore alert fatigue entirely and keep waking up`,1],[`Disable all alerts to get sleep`,1]]}
],
observability:[
 {t:"mcq",q:`When debugging a distributed system issue, you rely most on:`,o:[[`Traces/logs correlated across services`,5],[`Guessing based on past experience`,2],[`Adding print statements and redeploying repeatedly`,2],[`Asking each team individually with no shared tooling`,2]]},
 {t:"lk",q:`I design systems to be debuggable in production (structured logs, traces, metrics), not just correct in testing.`},
 {t:"sc",q:`A cross-service issue is hard to diagnose because logs aren't correlated. You:`,o:[[`Push for a shared trace/correlation ID across services`,5],[`Manually cross-reference timestamps in each service's logs`,2],[`Give up and wait for it to happen again`,1],[`Add ad hoc print statements in one service only`,2]]}
]
};

