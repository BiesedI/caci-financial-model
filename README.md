# CACI International | Quarterly FP&A model

**Illia Biesiedin** · Independent financial modeling case study · 19 December 2026

[Explore the live model](https://biesedi.github.io/caci-fpa-model/) · [Download Excel](https://biesedi.github.io/caci-fpa-model/CACI_FPA_Model.xlsx) · [View the Dashboard PDF](Dashboard.pdf) · [Read the variance memo](documents/Variance_Memo.pdf)

**How much cash could CACI generate if growth slows and collections slip?** I built a quarterly three-statement forecast to help an FP&A manager challenge a revenue plan, identify funding needs and distinguish cash available for allocation from cash the company plans to hold.

The Base case projects **$10,600.5M** of revenue for the year ending December 2027. Using September’s 2.1% organic growth rate in place of 5.0% reduces revenue by **$355.8M**. The near-term cash impact runs in the opposite direction because lower sales tie up less cash in receivables. That timing benefit can mask weaker earnings.

[![Excel Dashboard comparing growth paths, operating margin, contracted work, debt, liquidity and cash flows](images/Dashboard.png)](Dashboard.pdf)

## A five-minute review

| Question | Where to look | What to try |
| --- | --- | --- |
| How sensitive is the plan? | **Forecast** on the [live site](https://biesedi.github.io/caci-fpa-model/) | Switch between 5.0% and 2.1%. Follow revenue, profit and cash through 2030. |
| What could force a draw on the credit line? | **Stress tests** | Choose the case where receivables funding ends and collections slip ten days. Compare the cash floor with the closing balance. |
| How do the statements connect? | **Drivers → Schedules → Cash Flow → Balance Sheet** in Excel | Change the scenario in `Drivers!D6` on a copy. Trace receivables and debt to cash, then inspect **Checks**. |
| How would I explain the result to management? | [Variance memo](documents/Variance_Memo.pdf) | Review the earnings and cash drivers and the distinction between filed results and the earlier internal forecast. |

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

## Sources and scope

[Annual Form 10-K](https://www.sec.gov/Archives/edgar/data/16058/000162828026054195/caci-20260630.htm) · [September Form 10-Q](https://www.sec.gov/Archives/edgar/data/16058/000162828026066827/caci-20260930.htm)

Independent educational analysis built from CACI International's public SEC filings. Not affiliated with, reviewed or endorsed by CACI. Not investment advice.
