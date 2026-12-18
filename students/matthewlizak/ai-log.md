# AI log

**Matthew Lizak** · Source pillar · UST Harvest Supply

This file lives in the team repo at `students/matthewlizak/ai-log.md`.

Each entry is one prompt, what the AI produced, and what I kept, changed, or rejected. A number from the AI is not a source until it matches a real page or the dashboard row.

## Error I caught

The AI treated **purchase-order processing time** as **source cycle time**.

On Dec 2 it filled a metrics row with an APQC median from a 2015 Supply Chain 24/7 article: **1 day (24 hours)** without e-procurement and **0.33 days (8 hours)** with it. Those figures are hours from a requisition to a sent purchase order. Source cycle time, the metric on my pillar, is days from spotting a low-stock item to an approved order with the supplier.

The same article says e-procurement users have a supplier lead time about 9 days shorter. It never publishes both lead-time totals, so those hours could not stand in for a day count.

**How I checked it.** I compared the article’s measure (hours to transmit a purchase order) with the column our dashboard uses (`Source Cycle Time`, unit `days`). The hour figures do not belong in that row. I rejected them. The row that stayed, and the only numbers on the capability page, are the ones in `dashboard/metrics.csv`:

| | Days |
|---|---|
| Typical supplier | 40 |
| Cambium, after Zip (vendor claim) | 16 |
| Our promise | 20 |

Two other misses, both checked the same way: open the page or the file and compare it with the prompt.

- On the capability page the AI called 16 days “the company’s own report.” The CSV source line says it is Zip’s customer story, a vendor claim. The card was changed to say Zip published the number, and the note stays: we promise 20 days instead of 16 because of that.
- The home page link for the crop picker pointed at `/Built-In-UST/mn-crop-picker.html`. A local request for `/mn-crop-picker.html` returned **404**. The file is `students/matthewlizak/mn-crop-picker.html`. That URL returned 200 and still loaded `download.csv` (387 raw rows, 289 usable crop-year values).

## Prompt log

### Nov 12 — Download link on the crop picker

**Prompt.** Add a line, “download new data from here,” and link the USDA NASS Quick Stats query for Minnesota: survey, crops, state level, production in dollars, annual, from 2015 on, as CSV.

**Produced.** That sentence and link in the crop picker footer.

**Kept.** The page does not call USDA itself. The link is only for a person who wants a fresh download.

### Nov 12 — Home page link, drop totals, wait for a file

**Prompt.** Link the crop picker on the home page. Take the total rows out of the suggestions. Do not show results until a dataset is loaded.

**Produced.** A home page section, “Which crop should we add next?”, linking to `mn-crop-picker.html`. Picks, the ranking chart, the trend chart, and the table stay hidden until a file loads. A missing file does not show an error.

**Kept.** Crop names that contain “total” are left out, so lines like “FIELD CROP TOTALS” are not treated as a crop to add.

### Nov 12 — Use download.csv

**Prompt.** Use `download.csv` as the data source.

**Produced.** The page had been looking for `mn-crops.csv`. It was pointed at `download.csv` in the same folder, including the note at the top and the footer.

**Checked.** Loaded in a browser. The file had 387 rows and 289 usable crop-year values. With a five-year average the top suggestions were soybeans, sugarbeets, and hay and haylage. Corn still shows as a crop we already sell. Total rows stayed out.

### Nov 12 — Three notes in the code

**Prompt.** Add `// ME:` comments in my own words at three spots: where the data comes in, where it is kept while the page runs, and where it is changed. Do not write new code.

**Produced.** Three notes only. One on the `fetch` of `download.csv` (the page reads a file in the repo, not the USDA site). One on the `rows` list (one crop, one year, held in memory until refresh). One above the filter that drops totals, then the average and the charts.

**Kept.** No logic was changed in that pass.

### Nov 12 — Chat summary

**Prompt.** Write a markdown summary of this chat. Do not mention the ME comments. Put it in the matthewlizak folder.

**Produced.** A short summary: home page link, USDA download link, nothing shown until a file loads, total rows left out, and `download.csv` as the source.

**Kept.** That summary was the old text of this log. This file replaces it with the full prompt list.

### Nov 19 — Link under my name

**Prompt.** Put the crop picker link under my name on the main page. Matthew Lizak.

**Produced.** On the team list, my card got “Which crop should we add next?” That link is built in `app.js` when the GitHub username is `matthewlizak`.

**Changed later.** On Dec 7 the address was still the old root path. It now goes to `students/matthewlizak/mn-crop-picker.html`.

### Nov 19 — Class reflection, then shorter

**Prompt.** Answer four questions: what broke and the real cause, where the data lives and who could change it, who downstream would act on the page and what they need to trust it, and what the storefront must store for the signal to be trusted next week.

**Changed.** The next prompt said to answer from the crop picker only.

**Changed again.** Cut it to about 250 words.

**Produced.** A short reflection in the chat, not a new page in the repo. The data lives in `download.csv` in the repo. Anyone who can commit can change it. A buyer would use the ranking only if the file is the USDA download and the total rows stay out.

### Dec 2 — Move my work into my folder

**Prompt.** Put everything that is mine, namely the crop picker, in `students/matthewlizak/` so the commits show my work.

**Produced.** `mn-crop-picker.html` and `download.csv` moved into that folder.

**Kept.** The page still reads `download.csv` beside itself, so the move did not break the load.

### Dec 2 — Fill my Source row

**Prompt.** Fit the metrics file to my pillar. I am Source. The metric is source cycle time. The unit is days. I did not know what the source URL and source type were.

**Produced.** A row in the assignment columns, plus an explanation: `source_url` is the page a buyer can open to check the number, and `source_type` is not a column in this assignment.

**Rejected.** The 24-hour and 8-hour values. See the error above.

**Kept.** Pillar `SOURCE`, owner `Matthew Lizak`, metric `Source Cycle Time`, unit `days`. The values that stayed on the shared dashboard are 40, 16, and 20.

### Dec 2 — Build the dashboard from the assignment

**Prompt.** Here is the pitch assignment. Build where we are now. Make a dashboard that reads the metrics files under each student’s folder, including Ali’s, and make my row good.

**Produced.** A first dashboard that tried to read a metrics file inside every `students/` folder.

**Changed.** The team file is one shared `dashboard/metrics.csv`, one row per person. The page that shipped reads that file and shows each row next to the incumbent. The `// ME:` comment sits on the function that loads the file.

### Dec 2 — Link the dashboard, then fix a blank page

**Prompt.** Make a dashboard page, linked on the homepage, that reads `metrics.csv` and shows every row.

**Produced.** A Performance link on the home page and a table of every row.

**Prompt.** “Will it work in my browser?” Then a screenshot: the table did not show.

**Produced.** Opening the file directly (`file://`) blocks `fetch`. A copy of the rows was saved inside the page so a blocked request does not leave the screen empty.

**Kept.** On a normal web address the page still reads `dashboard/metrics.csv`. The saved copy is only the fallback.

### Dec 7 — Finish my dashboard line

**Prompt.** Finish the checkpoint. I am Matthew Lizak. Make sure my line in `dashboard/metrics.csv` is complete: pillar, owner, metric, unit, incumbent, our value, target, real company, source URL, and as-of date. The screenshot of the task was attached.

**Produced.** The live row was still incomplete. The dashboard showed PLAN with Ali’s sweet-corn yield, then my row: “Source Cyce Time,” 21 days incumbent, 10 days for us, and dashes for target, company, source, and date. MAKE and DELIVER/RETURN were empty. The AI started hunting a published day-count and did not write those four cells in that turn.

**Rejected.** Guessing a company and a URL to fill the blanks. A buyer has to be able to open the source. The 21 and 10 were already in the file with no citation, so they were not treated as finished either.

**What the row is now.** By the capability-page prompt the shared file already said: Source Cycle Time, days, incumbent 40, our value 16, target 20, real company “Cambium (Dallas TX) after deploying Zip - vendor claim,” source `https://zip.com/customers/cambium`, as of 2026. The capability page was required to use those three numbers and no others. I checked the page against that CSV line before calling the row done.

### Dec 7 — Fix the dashboard layout

**Prompt.** The page reads the metrics file, but the CSS is messed up. A screenshot of the live table was attached.

**Produced.** The shared storefront stylesheet was fighting the page. “Metrics” used the homepage hero size. The table had no panel, so “AS OF” wrapped onto two lines. The one-line footer sat in the dark site footer, and the content was stuck to the left edge. The eyebrow color was the light sage meant for a dark hero, so it nearly disappeared on the cream background.

**Changed.** `dashboard/index.html` now uses the harvest navbar (brand back to the storefront), the same fonts, a normal title, a cream header row, a green top border on the table, and a footer that lines up with the content. Pillar names are bold. “Source” links are gold and underlined. Column titles stay on one line. On a narrow screen the table scrolls inside the panel instead of squashing the columns. The page still fetches `metrics.csv`. The `// ME:` comment is still on that load.

**Checked.** Served the site and opened `/dashboard/`. The table showed every row, including Ali’s and mine. Headers did not wrap. The page itself did not scroll sideways.

### Dec 7 — Point the home page at my crop picker

**Prompt.** Link Matthew Lizak’s crop comparison tool properly on the home page.

**Produced.** The banner still pointed at `/Built-In-UST/mn-crop-picker.html`. The team card in `app.js` pointed at `mn-crop-picker.html` in the site root. Neither file exists. A local request for `/mn-crop-picker.html` returned **404**.

**Changed.** Both links now go to `students/matthewlizak/mn-crop-picker.html`. The picker stylesheet was `style.css` in its own folder, which 404s after the move, so it was pointed at `../../style.css`. The script cache on the home page was bumped so the team-card link is not stuck on the old file.

**Checked.** The banner’s address resolved to `http://127.0.0.1:8765/students/matthewlizak/mn-crop-picker.html`, which returned 200. The page loaded `download.csv` and still reported 387 raw rows and 289 usable crop-year values. Top picks were still soybeans, sugarbeets, and hay and haylage.

### Dec 12 — Capability page

**Prompt.** Build the Source capability page for a buyer, not for a professor. Before writing, find my folder, the shared stylesheet and header/footer, and my row in `dashboard/metrics.csv`. Create `students/matthewlizak/index.html` unless that file is already the data page. Match the site. No new frameworks. Numbers must match the row exactly: incumbent 40 days, ours 16 days, target 20 days. Six sections, in this order. Relative links. Fine on a phone. Do not edit anyone else’s files. If the home page needs a link, say what to add instead of editing it.

**Produced.** `students/matthewlizak/index.html`. The data page was already `mn-crop-picker.html`, so the capability page took `index.html`. It uses `../../style.css`, the harvest navbar, Playfair and DM Sans, and the same footer as the storefront.

The six sections, and what was kept from the prompt:

1. **Claim.** “Sold out? We restock your seed in under 3 weeks, about half the time of a typical supplier.” “Under 3 weeks” is the gold italic. That is 20 days, half of 40.
2. **Proof.** Three cards with bars: 40 days (full bar), 16 days (40% of that bar), 20 days (half, gold). The 40-day card links to the Supply Chain 24/7 report of the Hackett Group’s 2026 study. Under the cards, the metric line is the one from the prompt, plus a relative link to `dashboard/index.html`.
3. **How it works.** The information flow (request and approval) is what speeds the goods. One system holds inventory, reorder points, requests, approvals, and the supplier’s confirmation. Three steps: the system writes the request when stock drops under the reorder point, the purchasing lead approves it the same day, the supplier gets the order and confirms it in the system.
4. **Real company.** Cambium, Dallas, moved purchasing to Zip. Within six months the average went from 45 business days to 15 to 16. Source: `https://zip.com/customers/cambium`. The note is the one required: this is Zip’s own customer story, a vendor claim, so the promise is 20 days, not 16.
5. **What this doesn’t fix.** Faster paperwork cannot make seed grow faster. Backup growers are approved ahead of time, and buyers are told early when a variety is short. A wrong reorder point or bag weight orders the wrong thing faster. Item data is checked monthly against supplier records, and phone or email is the backup if the system is down.
6. **Signal.** “See the market data we watch:” links to `mn-crop-picker.html` in the same folder.

**Changed.** The first draft of the 16-day card said “the company’s own report.” That was wrong. Zip published it. The card now says “Zip published this number,” and the vendor-claim note stays in section 4. Section anchors sit below the sticky navbar so “The proof” is not hidden under it. Between tablet and phone the extra nav links hide so “Back to storefront” does not wrap into two lines. On a 390-pixel screen the three cards stack, the two limits stack, and the page width matches the screen (no sideways scroll).

**Rejected.** Editing `index.html` at the repo root in that turn. Teammates’ rows were not touched. Words like “orchestration” were kept out of the buyer copy. The study title still appears once, in the source line, because that is the name of the Hackett report.

**Checked.** Opened the page from a local server. The visible numbers were 40, 16, and 20, the same as the SOURCE row. Relative links were `../../index.html`, `../../dashboard/index.html`, and `mn-crop-picker.html`. The Hackett link and the Zip link are the URLs from the prompt.

### Dec 12 — Put the capability page on the home page

**Prompt.** Link it on the home page for me.

**Produced.** A second banner in the team section, under the crop picker. Tag “SOURCE.” Headline “Sold out? We restock seed in under 3 weeks.” The link text is “See the Source page →” and the address is `students/matthewlizak/index.html`.

**Checked.** The home page listed that link. Following it opened the capability page (the proof, how-it-works, and Zip story links were on the next screen). The crop-picker banner above it was left alone.

### Dec 18 — This log

**Prompt.** Finish the AI log. Log every prompt, what the AI produced, and what I changed or rejected. Point to at least one error I caught and how I checked it. Make it readable.

**Produced.** A first draft that was mostly December, then a second draft that added November and was still thin on the capability page and the dashboard fixes.

**Changed.** After “did you add everything?” the November crop-picker prompts went in. After “focus on the newer stuff too,” the Dec 7 dashboard row, the layout fix, the crop-picker 404, the six sections of the capability page, and the home-page banner were written out in detail above. November stays in the log. The later Source work is the part a buyer and the dashboard actually use.

## What I would not take from the AI

- Hours from a purchase-order study, presented as source cycle time in days.
- A source URL for numbers the page does not actually publish.
- Filling the empty 21-and-10 dashboard cells with a guessed company.
- Calling Zip’s customer story Cambium’s own report.
- A promise of 16 days when the target on the dashboard is 20.
- A home-page link to a crop picker path that 404s.
- Edits to teammates’ rows, or a home-page edit, when the prompt said to leave them alone.
