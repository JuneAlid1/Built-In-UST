Processing-or-fresh page chat summary
Decision question

The page opens with the question "Should our Make step serve processing plants or the fresh market first?" Below it, a short paragraph explains that UST Harvest Supply has to choose which buyers to build its Make step (cleaning, sorting and lot release) around first, and that the bigger market is where to start.

Crop dropdown and year slider

A dropdown picks the crop: sweet corn, snap beans or green peas. It opens on sweet corn, one of the team's three products. A slider sets the first year shown, from 2015 to 2025. The chart and the answer box both update when either one changes.

Answer box

The answer box gives a recommendation that changes with the crop. If more than half of the crop's value goes to processing plants, it says to build the Make step for processing-plant buyers first. Otherwise, it says fresh-market buyers first. It also shows the average processing share and the latest year's dollar values. For sweet corn from 2015, an average of 80% of the value went to processing (8 years with both numbers published), so the answer is processing-plant buyers. For snap beans from 2019, the share is 28%, so the answer is fresh-market buyers.

Chart

Each year has two bars: dark green for processing and gold for fresh market. Hovering over a bar shows its dollar value. When a number wasn't published, the chart draws a dashed outline instead of a bar, so the gap is visible. For sweet corn, that happens in 2021 and 2024, and for fresh market in 2015. Green peas are withheld in most years.

Missing numbers

USDA withholds a value, marked "(D)" in the data, when publishing it could reveal a single farm's or company's figures. Those values, and years missing from the download, are left out of the average. If a crop has no year with both numbers, the answer box says the split can't be shown instead of giving a recommendation.

What the AI got wrong

Testing found two bugs, both fixed. The dropdown first opened on green peas instead of sweet corn, and a fresh-market value missing from the download was labeled "withheld by USDA." The AI never committed to the repo, because it couldn't get permission to push, so every file was uploaded by hand. Values are in dollars, not pounds, so a change from year to year can come from price as well as how much was grown.

One thing the LLM got wrong, and how I checked it

In the first version of the chart, the AI labeled the 2015 sweet corn fresh-market bar withheld by USDA. That was made up. USDA hadn't withheld that number. It just wasn't in the download at all.

I opened processing-share-data.csv and searched for 2015. There are only three 2015 rows, and all of them are PROCESSING: sweet corn $73,214,000, green peas $45,156,000 and snap beans (D). There is no 2015 fresh-market row and no 2015 total row for sweet corn. A withheld number shows up in the file as a row with (D) in the Value column, and that row doesn't exist. So withheld by USDA was the wrong reason.

The chart now says not published for every gap. Hovering over a gap explains that the number was either withheld by USDA or isn't in the download. The note under the chart says that too.

Data checks

Yes. The data was downloaded on 2026-12-09 straight from USDA NASS Quick Stats (results page https://quickstats.nass.usda.gov/results/2A041952-EA91-37F2-B58A-C587652F881C) and saved unchanged as processing-share-data.csv. Its SHA-256 fingerprint matches the file USDA sent, character for character. As a check that made-up numbers would fail, for sweet corn processing plus fresh market equals USDA's total in every year where all three are published 8 of 8 years.

No. I asked the AI directly, and it said it did not make up or fill in any numbers. All 62 published values are uneven, none are a round million, and they jump around from year to year. All values end in 000 because USDA reports dollars to the nearest thousand. 25 values are withheld by USDA, marked (D), and the page shows a gap for those instead of an estimate.

USDA NASS Quick Stats, https://quickstats.nass.usda.gov/
students/ndmill14/processing-share-data.csv`, downloaded 2026-12-09. The page reads only this file, never the USDA site, so it keeps working if USDA goes offline.
If it breaks I need to check the csv and download a new file from and save it over the original file.
