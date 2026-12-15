---
sidebar_position: 999
---

# FAQ

## Common

<details id="why-do-the-values-from-the-budget-details-differ-from-the-evolution-stats">
<summary>Why do the values from the budget details differ from the evolution stats?</summary>

The month's balance value is **calculated differently** in the evolution stats compared to the budget details.

In the budget details:

* Only transactions associated with a category are accounted for
* Transfers for accounts marked as _"exclude from budget"_ are treated as expenses (e.g. loan repayment)
* It gives a **more practical** view of how your expenses compare to your income (for instance, loan repayments, apart
  from premiums, are actually contributing and adding to your patrimony. However, in practical terms, they still
  represent an immediate expense that needs to be covered by your income, like any other)

In the evolution stats:

* Doesn't look through the transactions
* Instead, it looks at balance snapshots for all accounts at the beggining of the month and compares them with snapshots
  from the end of the month. The difference in terms of totals represents the month's balance
* It provides a **more realistic** view of how your patrimony grew (or not) in that specific month

If you see discrepancies between both values, it might be because:

* You have uncategorized transactions
* You have transfers to accounts marked as _"exclude from budget"_ (e.g. loan repayment)

</details>

## Rules

<details>
  <summary>Why isn't the correct rule being applied to my transaction?</summary>

Are you sure you set up your rules correctly? Check the [rules page](rules.md) to learn more about how rules work and
some common pitfalls when setting them up.
</details>

<details>
  <summary>Can I have rules with OR logic (match this OR that)?</summary>

Currently, all conditions within a rule use AND logic. To achieve OR behavior, create multiple separate rules.
</details>

<details>
  <summary>What happens if no rules match my transaction?</summary>

The engine will attempt a fuzzy match fallback (entity first, then category). If that also fails, the transaction is
added without automatic categorization. You can manually assign a category and entity, or create a new rule for future
similar transactions.
</details>

## Investments

<details>
<summary>Why does the percentage beside my return differ from simple ROI?</summary>

The tables display cumulative time-weighted performance, estimated from monthly valuations and the timing of purchases and sales. Open the return details for simple ROI and, after a year, annualized rates. See [How to read investment statistics](./investments.md#how-to-read-investment-statistics).
</details>

<details>
<summary>Why do I have to set the current value manually?</summary>

The system is asset-agnostic - it doesn't know whether you're tracking a bank account, a stock, a cryptocurrency, or a
real estate investment. Pulling live prices would require integrating with every possible data source. Setting it
manually keeps things flexible and puts you in control of what "current value" means for each asset.
</details>

<details>
<summary>Why doesn't reinvested income count as income in the ROI calculation?</summary>

Because it's already in the asset. When income is reinvested as units, those units are part of your holdings. When you
set the current value, you're reporting the value of *all* units you hold - including the ones from income. Counting
them again separately would be double-counting.
</details>

<details>
<summary>What's the difference between a COST with units and an INCOME with internal fees?</summary>

They serve different purposes. A **COST with units** is a standalone loss - units that disappeared from your holdings
for any reason (burned, slashed, sold to cover a fee). An **INCOME with internal fees** is a gain that was partially
clawed back - you received units, but some were taken right back as fees. The income still happened; the net effect is
just smaller than the gross.
</details>

<details>
<summary>Why do internal and external fees give different ROI percentages for the same profit?</summary>

Simple ROI since inception = profit ÷ Money Out × 100. External fees increase Money Out (you paid cash). Internal fees don't (units were taken, not
cash). Same profit, smaller denominator → slightly higher percentage. Both are correct - they reflect a different cost
basis.
</details>

<details>
<summary>Can I record a transaction without fees?</summary>

Yes. The Fees & Taxes field is optional on BUY, SELL, and INCOME. Leave it empty and no fees are factored in.
</details>

<details>
<summary>What happens if I partially sell an asset?</summary>

Enter the value of the units you still own. MyFin removes the oldest units first when calculating the remaining cost. Sale proceeds reduce your net cash invested. If you sell everything, confirm a zero value to remove the position from the allocation charts.
</details>

<details>
<summary>What if I have an asset I didn't buy - an inherited position, a gift, a bonus?</summary>

Record a BUY with amount = 0 to establish a holdings baseline without a cost basis. Money Out stays at 0, ROI percentage
will be undefined (no denominator), and the absolute ROI will simply equal the current value.
</details>

## Goals

<details>
<summary>Do I need to create separate accounts for each goal?</summary>

No! That's the point of this feature. Goals work as a virtual allocation layer on top of your existing accounts. One
account can fund multiple goals.
</details>

<details>
<summary>What happens when I reach 100%?</summary>

The goal shows as complete with a checkmark. It remains active unless you archive it. You can continue to over-fund a
goal if you wish - the percentage simply stays at 100%.
</details>

<details>
<summary>Why is my goal showing as underfunded?</summary>

This happens when higher-priority goals consume the available balance before your goal can be fully funded. Either
increase your account balance, reduce higher-priority allocations, or adjust priorities.
</details>

<details>
<summary>How often does progress update?</summary>

Progress is calculated in real-time based on your current account balances. Whenever you view your goals, the system
recalculates based on the latest data.
</details>

## Year planner

<details>
<summary>Does the Year planner change my monthly budgets?</summary>

No. Monthly budgets are built and shown exactly as before. The Year planner adds a yearly view on top of them. Turning it
off hides that view and keeps your margins, so nothing is lost. See the [Year planner](year-planner/index.md).
</details>

<details>
<summary>Why didn't this month's surplus show up in the category's balance?</summary>

Only closed months count. The month in progress is shown separately as "Left to spend this month" and joins the balance
once it ends. Months without a budget never count. See [Only closed months count](year-planner/how-it-works.md#only-closed-months-count).
</details>

<details>
<summary>Why did a category send less than its percentage?</summary>

Because its balance was negative. A surplus first pays back what the category overspent beyond its margin, and only what
is left is split. See [Paying back comes first](year-planner/how-it-works.md#paying-back-comes-first).
</details>

<details>
<summary>I changed a margin (or a destination) and earlier months changed too. Is that a bug?</summary>

No. MyFin recalculates the whole year from January with the plan as it is now, so a change applies to every closed month of
the year. If you only want to move money from now on, use a move by hand. See
[Changing the plan mid-year](year-planner/how-it-works.md#changing-the-plan-mid-year).
</details>

<details>
<summary>Why did a category I never added appear in the plan with a margin of 0?</summary>

Another category sends part of its surplus to it, or you moved money to it by hand, or you chose "Stays in the category"
for it. Money that is kept or received needs a balance to land in, so the category joins the plan with no margin of its
own.
</details>

<details>
<summary>Can I send surplus to a savings or investment category?</summary>

No. Only categories that count for budgets can take part. Categories excluded from budgets stay out of the Year planner on
purpose. To see what could be saved or invested, look at "Left the budget" on the Year to date page.
</details>

<details>
<summary>Does a category's balance carry over to next year?</summary>

No. Each year starts again from the margin. The plan itself (margins and surplus choices) is copied from the previous year
until you save a new one.
</details>

<details>
<summary>Why does the Plan the year window show a smaller "available" amount than the Year to date page?</summary>

The window shows what the category has on top of the budgets of the months still to come. The Year to date page adds
those budgets, so it shows everything the category can still spend this year.
</details>
