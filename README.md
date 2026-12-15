# Engineering Role Match Assessment

A self-contained, client-side tool (no build step, no server, no dependencies).
Open `index.html` in any browser to run it.

## File structure

```
index.html              Page structure + progress/results containers
css/styles.css           All visual styling
data/competencies.js     The 39 competencies + all 3-per-competency questions
data/roles.js            The role list + each role's weight profile (0-3 per competency)
js/app.js                Rendering, navigation, scoring, results — reads the data
                          files dynamically, you shouldn't need to touch this.
```

## What you'll edit most often

**`data/roles.js`** — add/remove/rename roles, change what a role weights heavily.
**`data/competencies.js`** — add/remove competencies, edit question wording or options.

Both files have a comment block at the top with the exact format and a
step-by-step "how to add a new X" checklist. Everything else in the app
(question count, role count, the weight matrix, the progress bar, the
results scoring) reads these two files at runtime — there are no other
places that need to change when you edit them.

## Quick reference

**Add a role:**
1. `data/roles.js` → add a row to `ROLES`: `["id","Display Name",["tag1","tag2"]]`
2. `data/roles.js` → add a matching entry to `OVERRIDES` with its weight profile
   (only list competencies that differ from the baseline weight of 1)

**Add a competency:**
1. `data/competencies.js` → add `["id","Name"]` to `COMPETENCIES`
2. `data/competencies.js` → add `QUESTIONS["id"] = [...]` with exactly 3 questions
3. `data/roles.js` → optionally add weights for this competency to relevant roles
   in `OVERRIDES` (anything unlisted defaults to weight 1)

**Change a role's weighting:** edit its object in `OVERRIDES` in `data/roles.js`.

**Change a question:** find it by competency id in `data/competencies.js`, edit
the text/options/scores in place.

## Testing your edits

Since there's no build step, just open `index.html` in a browser after
saving. If something looks off (weight matrix column missing, questionnaire
skipping a competency, results crashing), check the browser console first —
the most common issue is a typo in a competency `id` that doesn't match
between `data/competencies.js` and `data/roles.js`.

For a faster check without opening a browser, run the included verifier
from this folder:
```
node verify.js
```
It checks: every competency has exactly 3 well-formed questions, every
weight override references a real competency id, every role tag has
matching company text, ids are unique, and a mock scoring pass doesn't
crash or produce out-of-range scores. It's the fastest way to catch a
typo right after editing `data/roles.js` or `data/competencies.js`.

