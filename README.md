# ndmill14 — Make: Faster Batch Release

**Pillar:** Make
**Team link in the chain:** _[fill in from project brief]_
**Metric:** Make cycle time (% of baseline lead time)

## The claim

> "Your order is made 20% faster, and you can check its production status at any time."

## How it works

The system mainly improves the **information flow**, which speeds up the **goods flow**, because finished batches stop waiting on paperwork before they can ship. It captures machine timestamps, inspection results and operators' notes, and an AI agent turns them into a complete batch record, flags missing signatures or unusual readings, and updates the buyer's order-status view. The agent does the first-pass review; a quality manager still makes the final decision to release each batch.

## The new constraint

**The agent's mistakes:** if the agent misses an error in a batch record, or invents a detail that isn't in the notes, a quality manager who has come to trust it may approve a bad batch. The faster review creates a new risk of bad product reaching the buyer.

**Mitigation:** we check a random sample of the agent's reviews by hand each week, and anything the agent marks as unclear goes to a person.

## Dashboard row

| pillar | owner | metric | unit | incumbent_value | our_value | target | real_company | as_of |
|---|---|---|---|---|---|---|---|---|
| Make | ndmill14 | Make cycle time | % of baseline lead time | 100 | 80 | 75 | AstraZeneca (Wuxi) | 2024-10-08 |

**Is the baseline fair?** Only partly. The unit is consistent, but the incumbent value of 100 is a placeholder index, not a measured lead time from a real competitor. AstraZeneca Wuxi is a large pharmaceutical plant that ran 34 digital projects over several years, a very different firm and time period from ours. Our 80 is a goal after an adjustment period, not a day-one result.

## Real company example

**AstraZeneca, Wuxi (China) plant.** Facing price cuts and volatile demand, the plant rolled out 34 digital and AI use cases to synchronize manufacturing. Reported results: 44% shorter manufacturing lead time, 55% more output, 80% fewer non-perfect batches, 54% higher labor productivity.

- Source: [World Economic Forum, Global Lighthouse Network, Oct 2024](https://www.weforum.org/media/world-economic-forum-recognizes-leading-companies-transforming-global-manufacturing-with-ai-innovation-bcdb574963/)
- Independent or vendor? Independent (WEF does not sell the technology), but based on data the company submitted.

## Independent evidence

[U.S. Census Bureau working paper CES-25-27, "The Rise of Industrial AI in America"](https://www.census.gov/library/working-papers/2025/adrm/CES-WP-25-27.html) uses Census survey data on tens of thousands of U.S. manufacturers (2017 and 2021). It finds a "J-curve": firms adopting industrial AI lose productivity at first (about 1.33 percentage points) before gaining later. This **complicates** AstraZeneca's 44%: that is a best case, so we claim a modest 20%.

## Switching costs

[NIST / RTI International, *Economic Impact of Inadequate Infrastructure for Supply Chain Integration* (2004)](https://www.nist.gov/document/report04-2pdf) estimates that a lack of shared data standards between trading partners cost the U.S. auto industry more than $5 billion a year and electronics nearly $3.9 billion, through manual data entry, duplicated work and redundant systems.

**What our buyer would change:** only setting us up as a supplier and approving our product quality, because we would accept their existing order format, item codes and labels, so their daily workflow stays the same.

## Agent task

Of three weekly tasks (production schedule, batch record review, weekly performance report), we would hand the **weekly report** to an agent first because it is low-risk. The **bottleneck** is batch record review, so that is the next step, with the agent as a first-pass checker and a person making the release decision.

## NLP / generative AI opportunity

Generative AI could read operators' free-text inspection notes and deviation emails and turn them into structured batch records with timestamps and issue codes, which make cycle time depends on.
