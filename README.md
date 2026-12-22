# CACI International | Quarterly FP&A model

**Illia Biesiedin** · Independent financial modeling case study · 19 December 2026

[Explore the live model](https://biesedi.github.io/caci-fpa-model/) · [Download Excel](https://biesedi.github.io/caci-fpa-model/CACI_FPA_Model.xlsx) · [View the Dashboard PDF](Dashboard.pdf) · [Read the variance memo](documents/Variance_Memo.pdf)

**How much credit would CACI need if its receivables facility expired and customers paid ten days later?** In my December 2026 stress case, cash falls to a **$72.5M deficit** before financing. A **$222.5M revolver draw** restores the $150.0M reserve. Quarter-end liquidity depends on borrowing. Weekly lows remain unknown.

**My recommendation** is to confirm access to the line before committing cash. Keep 5% organic growth as a provisional planning case and size spending commitments against 2.1% until program leads substantiate funded start dates, staffing and award timing.

## What I built

I reconstructed a quarterly three-statement model from public filings, traced how a cash plug concealed errors in an earlier model, and tested whether those errors could recur. I separated the six-month fiscal transition from full December years and modeled how receivables, principal payments and refinancing change cash requirements. The [defect log](documents/Defect_Log.pdf) and [variance memo](documents/Variance_Memo.pdf) show the technical investigation and the recommendation I would bring to management.

[![Excel Dashboard comparing growth paths, operating margin, contracted work, debt, liquidity and cash flows](images/Dashboard.png)](Dashboard.pdf)

## A five-minute review

| Question | Where to look | What to try |
| --- | --- | --- |
| How sensitive is the plan? | **Forecast** on the [live site](https://biesedi.github.io/caci-fpa-model/) | Switch between 5.0% and 2.1%. Follow revenue, profit and cash through 2030. |
| What could force a draw on the credit line? | **Stress tests** | Choose the case where receivables funding ends and collections slip ten days. Compare cash before the draw, borrowing and unused capacity. |
| How do the statements connect? | **Drivers → Schedules → Cash Flow → Balance Sheet** in Excel | Change the scenario in `Drivers!D6` on a copy. Trace receivables and debt to cash, then inspect **Checks**. |
| How would I explain the result to management? | [Variance memo](documents/Variance_Memo.pdf) | Review the earnings and cash drivers and the distinction between filed results and an **UNVERIFIED** estimate from my earlier workbook. |

## How to challenge the forecast

| FY December 2027 | Base | Growth only | Full Downside |
|---|---:|---:|---:|
| Organic growth | 5.0% | 2.1% | 2.1% |
| Sales | $10,600.5M | $10,244.8M | $10,244.8M |
| Operating income | $980.3M | $937.4M | $886.2M |
| Closing cash | $1,247.7M | $1,267.2M | $806.9M |

The growth-only path starts FY27 with $20.6M more cash from the transition. Its year-end advantage narrows to $19.5M and reverses by FY30. Full Downside adds cost pressure, five collection days and loss of receivables funding. In Excel, switch **Drivers D6** to Upside and verify that the FY27 headline and Summary both show $10,872.9M.

Base sales grow **6.0%** against calendar 2026, which combines three reported quarters and one estimate. The June 2026 remaining performance obligation cohort covers **40.5%** of the FY27 plan. The remaining $6,312.5M may include options and subsequent awards. Funded backlog increased from June to September, but the timing of work remains uncertain.

Check **Summary rows 114–129** for funding and cost exposure. At FY26 mix, an unrecovered 0.5% cost overrun on fixed-price sales reduces EBIT by $16.1M. In a separate stress, losing 10% of sales outside the June cohort leaves $771.5M of EBIT if indirect costs stay fixed, versus $904.2M if those costs scale down.

## What would change my recommendation?

**Funding.** If receivables sales stop, the December buffer falls to $45.7M. Each extra day ties up $26.8M. Borrowing begins after **1.70 days**. On a copy, set Drivers F20 to zero and try one and two days in D135. Confirm both the borrowing amount and the remaining line. Invalid renewal flags trigger runoff and a failed control.

**Order conversion.** Compare October 2026 through September 2027 on the same $10,477.2M sales base. The June cohort accounts for $5,152.0M (49.2%). September RPO of $14,300.0M at 43% conversion implies $6,149.0M (58.7%). Timing and scope can change. Do not add the cohorts or book their difference as new business. I would ask program leads for funded start dates and staffing to support the $355.8M Base premium.

**Cash quality.** Of the $339.7M increase in FY June 2026 operating cash, $36.0M came from earnings, $172.4M from the deferred tax adjustment, $70.2M from receivables and $61.0M from other movements. I would avoid extrapolating tax and collection timing.

**Cost flexibility.** With half of indirect costs fixed, the shortfall above leaves $837.8M of EBIT. Drivers D183 is an assumption to replace with cost pool evidence. Summary rows 130–159 contain these comparisons.

## Methodology

- **Revenue.** Each open quarter starts with the corresponding prior-year quarter. Organic growth applies to that base. The acquisition adjustment covers missing ownership days only. The June 2026 obligation balance tracks how much of the plan is contracted. Adding it to projected sales would double count revenue.
- **Earnings and cash.** Cost ratios, scheduled depreciation and amortization, interest and tax determine profit. Working capital converts profit to cash. Capital spending, debt maturities and revolver activity determine closing cash, which feeds the balance sheet. Cash is never a balancing plug.
- **Quarterly updates.** The September 2026 quarter is the last reported quarter in this release. The six months from July to December 2026 are a transition period. Forecasts use December year ends through 2030. A separate June view supports comparison with guidance, whose timing remains unverified.
- **Controls.** The workbook tests 26 control families. I checked each family by redirecting its inputs to blanks on disposable copies. Each triggered its own control and the master. The [defect log](documents/Defect_Log.pdf) explains the errors that motivated these tests. Accounting checks cannot validate the commercial assumptions.

## Key assumptions to challenge

| Driver | Base | Why it matters |
| --- | ---: | --- |
| Organic growth | 5.0% | Planning judgment. The slower case uses 2.1% from the September quarter. |
| Direct and indirect costs | 66.8% and 21.02% of sales | Annual cost relationships anchor margin. Contract mix and overruns can change it. |
| Effective tax rate | 24.5% | Changes the conversion of pretax income into earnings. |
| Gross collection period | 74 days | Slower collection increases funding needs. |
| Receivables sales (MARPA) | Renewal assumed | Renewal is unverified. The stress cases test loss of funding. |
| Liquidity | $150M cash floor, 5.18% revolver cost | The floor drives borrowing. The model assumes refinancing at maturity and no discretionary cash deployment. |

The site shows a snapshot of the recalculated workbook. Use Excel for custom assumptions. Presentation pages show USD millions and the statements use USD thousands. See the [model guide](documents/Model_Guide.pdf) for definitions and the quarterly update process.

## Quarterly handoff

FP&A archives the forecast before loading the next standalone quarter. The controller checks the source, the close marker and the reported series. Treasury verifies weekly liquidity before authorizing commitments. Check Drivers D184 for invalid entries and resolve any failed control before distribution.

## Using the review materials

The [model guide](documents/Model_Guide.pdf) covers ownership and the quarterly close. The [practice files and question bank](https://biesedi.github.io/caci-fpa-model/) are optional training material under Documents. The synthetic example is separate from the CACI forecast.

## Sources and scope

[Annual Form 10-K](https://www.sec.gov/Archives/edgar/data/16058/000162828026054195/caci-20260630.htm) · [September Form 10-Q](https://www.sec.gov/Archives/edgar/data/16058/000162828026066827/caci-20260930.htm)

Independent educational analysis built from CACI International's public SEC filings. Not affiliated with, reviewed or endorsed by CACI. Not investment advice.
