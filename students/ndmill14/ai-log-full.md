# Full AI log: Nate Miller (ndmill14)

Tool: Claude (claude.ai). Covers Dec 8–21, 2026. Times are America/Chicago, when each request was sent. Requests are shortened, not word for word.

## What the AI produced

| File or output | Where it ended up |
|---|---|
| `students/ndmill14/index.html`: Make capability page (claim, proof, how it works, AstraZeneca example, limits, signal) | Repo and live GitHub Pages site |
| `students/ndmill14/processing.html` (first called `processing-share.html`): data page that answers "processing or fresh first?" with a crop dropdown, year slider and chart | Repo and live site |
| `students/ndmill14/processing-share-data.csv`: USDA NASS Quick Stats download, 88 rows, downloaded 2026-12-09 | Repo and live site |
| `students/ndmill14/README.md`: capability write-up, revised after peer review | Repo (revised version handed over; peer-review version not committed when last checked) |
| `students/ndmill14/ai-log.md`: chat-summary AI log, later edited by me | Repo |
| MAKE row in `dashboard/metrics.csv` (100 / 80 / 75, % of baseline lead time) | Repo and team dashboard |
| MAKE banner for the home page `index.html` | Repo and live site |
| `peer-review.md`, `switching-risk.md`, `pitch-script.md` | Handed to me as files |
| "Make pitch: faster lot release" slide deck, 9 slides with speaker notes | Claude artifact |
| Written answers for each checkpoint and exit slip | Chat |

## Biggest things the AI got wrong

1. **Vendor sources first.** Its first examples (Danone/ToolsGroup, Walmart/Pactum, STC/SourceDay) all relied on numbers from the companies or the vendors selling the software.
2. **Poor-fit example.** It picked AstraZeneca, a pharmaceutical plant, for a Minnesota crop business before it knew what my team sells.
3. **Made-up chart label.** It labeled a 2015 gap in the chart "withheld by USDA" when the number just wasn't in the download. I checked by searching the CSV for 2015.
4. **Summarized pages it couldn't open.** It wrote answers about the Investopedia and ITAM Forum pages without being able to read them.
5. **Helped cause the broken dashboard row.** Its "days" option led to an 11-field row that shifted every column.
6. **No commits.** It never got permission to push, so every file was uploaded by hand.

## Full prompt log

Columns: time | request | what the AI did | what was wrong | files

### Tuesday, Dec 8

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 14:12 | SCOR pillar, metric, real company and source URL | Picked Plan and forecast accuracy, with Danone's machine-learning forecasting (20% less forecast error, 92% accuracy) | Request: didn't give my pillar or the metric table, so the AI guessed. AI answer: ToolsGroup vendor case study, results from about 2011–2012 | none |
| 14:14 | My pillar is Source | Switched to Walmart's Pactum AI negotiation chatbot (68% of deals closed, 3% savings), citing Bloomberg | AI answer: numbers came from Walmart and Pactum themselves; metric guessed without the table | none |
| 14:16 | A company that improved supplier OTIF or source cycle time | Found STC: supplier on-time delivery 66% → 93% with the SourceDay portal | AI answer: vendor case study; on-time only, not in-full | none |
| 14:18 | Is that a real company? | Confirmed STC Material Solutions, Vermont, bought by IDEX for $206M in 2023 | None | none |
| 14:23 | Checkpoint: pillar, link, Level 1 metric, claim, example (message cut off) | Filled what it could and flagged that supplier OTIF isn't strictly Level 1 | Request: cut off, and team link unknown | none |
| 14:24 | Same checkpoint, including a PR link for metrics.csv | Labeled STC a vendor claim and drafted a CSV row | AI answer: no repo, so no PR link; columns guessed | none |
| 14:26 | Is dashboard/metrics.csv it? | Explained the file is in the class repo | Request: nothing attached | none |
| 14:33 | What is my team's link in the chain? | Said it couldn't know and guessed food/agriculture | AI answer: didn't check team.json, which says Source, Chain A | none |
| 14:35 | Redo it with Make | Switched to AstraZeneca Wuxi: 44% shorter lead time (World Economic Forum) | AI answer: pharma plant is a poor fit for a crop business | none |
| 14:38 | Fill out the metrics.csv fields | Used % of baseline lead time: 100 / 56 / 50 | AI answer: 100 was a made-up index; it also offered a "days" option that later ended up in the row | none |
| 14:39 | What is a good claim? | Suggested "made in about half the time" | AI answer: copied AstraZeneca's best case, too ambitious | none |
| 14:40 | I need something doable | Narrowed to 20% faster plus order tracking; row changed to 80 / 75 | None | none |
| 14:45 | Non-vendor source for the company result | Found no independent check of the 44%; used a U.S. Census Bureau study showing AI adopters slow down before speeding up | AI answer: the study measures productivity, not lead time | none |
| 14:53 | Which link is better? | Recommended the Census page over the MIT Sloan summary | None | none |
| 14:57 | Three weekly tasks, rank for an agent, name the bottleneck | Weekly report first (low risk); lot record review is the bottleneck | AI answer: generic manufacturer tasks, not crop-specific | none |
| 20:47 | Source on switching costs or system integration | Found NIST / RTI (2004): poor integration costs about 1.2% of shipment value | AI answer: source is from 2004 | none |
| 20:51 | Use the Investopedia switching-costs page | Wrote a summary without being able to open the page | AI answer: site blocked the AI; summary based on general knowledge; no data in the source | none |
| 20:57 | Use the ITAM Forum page: what would my buyer change? | Couldn't open it either; listed buyer workflow changes | AI answer: didn't read the page; article is about IT software | none |
| 21:01 | Would the buyer have to change? | Split unavoidable steps (setup, quality approval) from what we take on (order format, item codes, labels) | None; corrected an overstated list | none |
| 21:06 | Paste my row, judge baseline fairness, name an NLP use | Said the baseline was only partly fair; suggested AI turning inspection notes into batch records | None | none |
| 21:11 | Claim, how it works, new constraint | Wrote claim, information-flow explanation, and agent mistakes as the constraint | None | none |
| 21:12–21:17 | Commit a first draft to students/your-name/ | Repo connection declined 3 times, then connected without push access; wrote README.md for me to upload | AI answer: never committed; my upload lost formatting and later sections | students/ndmill14/README.md |
| 22:35 | Is my metrics.csv row complete? Dashboard // ME: comment? | Found my MAKE row had 11 fields (both "days" and "% of baseline lead time"); gave a fixed row; confirmed the dashboard already had // ME: | AI answer: its earlier "days" option helped cause the bad row; couldn't push the fix | dashboard/metrics.csv |
| 22:39 | Live dashboard link, fair comparison, baseline source | Gave the GitHub Pages link; defined incumbent as a typical manufacturer; cited the Census study | AI answer: didn't verify the link; Census gives no lead time in days | none |
| 22:41 | Toughest buyer objection, answer, one change with commit link | Objection: "your evidence is a pharma plant." Narrowed the claim, added "What we have not proven yet," restored missing sections | AI answer: couldn't commit, so no commit link | students/ndmill14/README.md |

### Wednesday, Dec 9

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 19:14 | Build one self-contained HTML file (template, brackets unfilled) | Built a processing-vs-fresh page from Matt's USDA download, with dropdown, slider and chart; tested it | Request: brackets unfilled. AI answer: two bugs fixed in testing (opened on green peas; mislabeled a missing value "withheld by USDA") | processing-share.html || 19:22 | Best source: Open-Meteo, Quick Stats web tool or API? | Recommended the Quick Stats web tool; flagged Matt's API key showing on his public page | None | none |
| 19:26 | Fill in the brackets and save as HTML | Added the decision and a recommendation that changes with the crop; saved the prompt in a comment | Request: unclear whether to save the prompt or the page; AI did both | processing-share.html |
| 19:28 | Start your AI log | Created the log in the team format, backfilled every request | AI answer: early prompts shortened | ai-log.md |
| 19:30–19:32 | Build it like Matt's summary; take out three parts (review comments) | Rewrote as a chat summary; removed "IN CLAUDE," the opening sentence and the Data source paragraph | None | ai-log.md |
| 19:32 | Is the data real? Did the AI make it up? Where does it live? | Compared all page rows to the CSV (0 mismatches); checked processing + fresh = total; no round numbers; listed where the data lives | AI answer: checked against Matt's file, not a fresh download | ai-log.md |
| 19:33–19:34 | Save a data copy in my folder and load from it; then "don't use Matt's" | Switched the page to load a CSV from my folder; deleted the copy made from Matt's data | AI answer: first reused Matt's download | processing-share.html |
| 19:41–19:46 | Template again; requirement again | Asked what I wanted, then filled the template; explained the page was ready except for the data file | None | none |
| 19:48–19:50 | Can you pull the CSV? (then: use the built-in browser) | Used the built-in browser to run the Quick Stats query, saved the CSV unchanged (fingerprint matches USDA), updated the page and data checks | AI answer: workspace blocked from USDA; Claude in Chrome wasn't connected | processing-share-data.csv, processing-share.html, ai-log.md |
| 19:58 | Add three // ME: comments | Added comments where data comes in, where it's kept, and where it's changed | AI answer: drafted in a student voice; I need to reword them | processing-share.html |
| 20:00–20:02 | Why do I not have any code? Give me the code | Explained the code is inside the HTML file; pasted the full code | Request: the file was opened as a page | none |
| 20:16 | Show my AI log; add one thing the LLM got wrong and how I checked | Added the 2015 "withheld" mistake, checked by searching the CSV | None | ai-log.md |
| 20:20–20:28 | Remake without the prompt log; remove "Not linked yet"; my edited versions | Removed sections; saved my pasted edits; suggested three small fixes | None | ai-log.md |
| 20:32 | Exit slip: what broke, where data lives, who acts downstream, what to store | Drafted answers: file:// blocking, repo write access, processing-plant buyers, a fingerprint record | None | none |
| 20:41 | Who would act on my page downstream? | The buyer and production planner at processing plants in the Make link | None | none |

### Thursday, Dec 10

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 07:58 | Peer review: objection, answer, change, commit link | Found the peer-review README was never committed; resent it with commit steps | None | README.md |
| 08:03–08:13 | Make it a .md; label it "switching risk"; three edits | Wrote the answers as a markdown file, renamed it, and made my edits | AI answer: noted the content was peer review, not switching risk | peer-review.md, switching-risk.md |
| 08:35 | Where does "What we have not proven yet" go? | Between "How it works" and "The new constraint"; gave paste-ready text and two matching edits | None | none |
| 08:39–08:43 | Draft the pitch's switching risk section; trim it | Wrote buyer workflow changes and what our firm takes on; cut to two sections | None | switching-risk.md |

### Friday, Dec 11

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 18:50 | "Smart factory cut downtime 40%": what's missing? Does my claim have a baseline? | Listed baseline, period, comparison, definition and source; said my claim had no baseline in days | None | none |
### Sunday, Dec 13

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 19:44 | Build my capability page using Matt's as the example | Built index.html with all six elements; fixed a style bug that made the big numbers tiny; found my data page broken (CSV renamed and re-saved with tabs) | None | index.html, processing-share-data.csv |
| 19:48–21:07 | Is that enough code? Let me see it | Confirmed the page was complete; pasted the full code | None | none |
| 21:23 | Put the site on Vercel | Gave steps: fork the repo, sign up with GitHub, import as a static site | AI answer: didn't deploy anything; account creation is mine to do | none |
| 21:26–21:39 | Pitch script (claim, number, example, handoff); make it .md; drop my name | Wrote a 250-word script and saved it | AI answer: guessed Shaquille as the next speaker from team.json | pitch-script.md |

### Monday, Dec 14

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 15:48 | What is my claim? | Quoted it; noted the README version says "We aim to" | None | none |
| 15:56–16:01 | Why isn't my page on the site? Compare with Ali's and Matt's. Will the fix work? | Found three problems: my index.html was cut off, no MAKE banner on the home page, CSV missing. Tested all fixes on a copy of the site. Found the home page's styles only load on GitHub Pages, not Vercel | None | none |
| 15:58 | Why is the target 75 but the actual 80? | Lower is faster: 80 is now, 75 is the next goal | None | none |
| 16:02–16:16 | Give me the code; where's the top-level index; put my banner between Plan and Deliver; give the data | Gave a compact page, the banner, its exact location (after line 255), and the CSV text | None | none |
| 16:16–16:22 | Is my banner/CSV in? Is it live? | Banner live; CSV uploaded as "processing-share-data (1).csv"; after renaming, confirmed the chart works on the live site | Request: browser added " (1)" to the file name | none |
| 16:24–16:59 | Canvas submission; do I need a PR? Does it matter? | Gave the live URL and objection sentence; found no PR existed (all commits went straight to main); gave PR steps | None | none |
| 17:01 | Did I answer the buyer objection? | Mostly; the headline and "Our promise" card still read like a guarantee; gave two fixes | None | none |
| 17:06 | Make a couple of slides | Built a 5-slide deck: cover, number, how it works, AstraZeneca, limits and handoff | None | slide deck |
| 17:09 | Move slides to another presentation | Export to PowerPoint, then reuse or import slides | None | none |
| 17:10–17:11 | Slide with claim, what we do, target and incumbent; use the team's Pain 3 card as the incumbent | Added a summary slide; set the incumbent to "slow, uneven batches" | AI answer: flagged that the team card says seed while my deck says vegetables | slide deck |
| 17:34 | Other helpful slides; build them | Added market signal (80% processing chart), switching, and proof-plan slides: 9 total | None | slide deck |
| 21:13–21:20 | Units: days, bags or %? Better option? Original cycle time? Similar industry? | Explained % of baseline; offered days from pharma benchmarks (10–40 days, 30 common); bags would be throughput; found seed germination tests take 7–8 days | AI answer: pharma benchmarks are a poor fit; no published total release time for seed | none |
### Tuesday, Dec 15

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 07:37–07:38 | How long is a germination test? Would we need them? | About a week; required by Minnesota Seed Law for seed sold for planting, not for vegetables sold as food | None | none |
| 07:40–07:41 | Baseline unit? Include shipping? | Days; shipping belongs to Deliver and would turn it into order fulfillment cycle time | None | none |
| 07:47 | Who buys sunflower and wild rice? | Sunflower: oil crushers, confection processors, birdfood. Wild rice: processors, food manufacturers, retail | None | none |

### Monday, Dec 21

| Time | Request | What the AI did | What was wrong | Files |
|---|---|---|---|---|
| 15:09 | I need a full AI log of what you produced | Wrote this log from the whole conversation | AI answer: rebuilt from the chat, since my edited ai-log.md had dropped the earlier prompt table | ai-log-full.md |
