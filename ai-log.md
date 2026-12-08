[ai-log (1).md](https://github.com/user-attachments/files/36016789/ai-log.1.md)
# AI Log

Started: Mon 2026-12-07, 22:30 (America/Chicago)
Columns: time | request | what the AI did | what was wrong | files

"What was wrong" covers two things: problems in how the request was worded (unclear, typos, unfilled placeholders) and problems or limits in the AI's answer.

| Time  | Request | What the AI did | What was wrong | Files |
|-------|---------|-----------------|----------------|-------|
| 22:27 | Build one self-contained HTML file showing when sweet corn truck pickups in southern Minnesota are most likely delayed by heavy rain (Jul-Sep), by region, using Open-Meteo precipitation/time data, with a filter and an updating chart, plus plain-English comments on data source and storage. | Wrote the HTML page: county and year dropdowns, heavy-rain threshold slider, next-day toggle, weekly bar chart, region comparison line chart, summary sentence and table. | Request: the prompt was a template with square brackets left in, and "precipatation" was misspelled. It said to filter by "county / year / crop" without choosing, and Open-Meteo has no crop data, so crop was dropped. AI answer: never tested in a browser, so the live data load and charts are unverified. "Self-contained" still needs internet for Open-Meteo and the Chart.js library. Each county is one point near a town, not the whole county. Delays are judged by rain alone. | mn-sweet-corn-rain-delays.html |
| 22:29 | Save as an HTML file and open in browser. | Confirmed the file was already saved. Could not open it in the browser; gave manual steps. | AI answer: could not do the "open in browser" part (not available on the free plan). Request: the file was already saved, so the first half was redundant. | none new |
| 22:30 | Start an AI log from now on. | Created this log and backfilled the earlier requests. | Request: "AI log" could mean several things, so the AI guessed (a running record of requests and actions). | ai-log.md |
| 22:30 | Note what is wring [wrong] when I ask questions. | Added the "What was wrong" column and filled it in for every row. | Request: "wring" is a typo for "wrong", and it is unclear whether you wanted problems in your questions, in the AI's answers, or both. The AI covered both. | ai-log.md |
| 22:32 | Is it real data? | Explained that the page pulls live data from Open-Meteo, with nothing hardcoded or invented, but that the numbers are modeled weather-history data, not rain gauge readings. | AI answer: the live fetch was never tested, so no real numbers had been checked. Request: fine, but "real" could mean raw station readings, which this is not. | ai-log.md |
| 22:34 | Is it real data? (asked again) | Answered again. Tried one live request to Open-Meteo to check the data, but the session refused it, so nothing was verified. | Request: repeated question, probably because the 22:32 answer never reached you in the chat. AI answer: could not confirm the live data from here. | ai-log.md |
