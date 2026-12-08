---
sidebar_position: 1
title: Year planner
description: Give categories with irregular spending a yearly margin on top of their monthly budgets.
---

# Year planner

:::info Experimental feature
The Year planner is still being tested and may change before it is officially released. It is turned off by default.
See [Turning it on](#turning-it-on) below.
:::

Monthly budgets work well for spending that looks the same every month, like rent or a phone bill. They work badly for
spending that comes in waves. Groceries are higher in a month with guests, the car needs new tyres every few years, clothes
are bought twice a year in the sales. With monthly budgets alone, those categories look "over budget" in one month and
"under budget" in the next, and it is hard to tell whether the year as a whole is going well.

The Year planner adds a **yearly view** on top of your normal monthly budgets. Nothing about how you build monthly budgets
changes. You simply pick the categories you want to follow over the whole year, and for each one you can:

- give it a **yearly margin**: extra money for the year, on top of its monthly budgets;
- decide what happens to the **surplus** (the money left unspent) when a month ends: it stays in the category, it
  leaves the budget, or part of it is sent to other categories.

MyFin then tells you, for each of those categories, **how much is still available until December** and whether spending
is going faster than the plan expected.

## The idea in one example

You budget **€500 a month** for Groceries, and give it a **€300 margin** for the year.

| Month    | Budget | Spent | What happens                                   | Balance after the month |
|----------|-------:|------:|------------------------------------------------|------------------------:|
| Start    |        |       | The year begins with the margin                |                    €300 |
| January  |   €500 |  €440 | €60 was not spent, it stays in Groceries       |                    €360 |
| February |   €500 |  €620 | €120 overspent, taken from the balance         |                    €240 |
| March    |   €500 |  €480 | €20 was not spent, it stays in Groceries       |                    €260 |

February went over its monthly budget, but Groceries is still **€260 ahead** for the year. Without the Year planner,
February would simply be "€120 over budget" with no way to see that January and March made up for it.

You will find this example, and variations of it with surplus sent to other categories, in the
[worked examples](examples.md).

## Key words

These words appear in the app and throughout these pages.

| Word                         | What it means                                                                                                                                        |
|------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Margin**                   | Extra money a category gets for the whole year, on top of its monthly budgets. It can be zero.                                                       |
| **Surplus**                  | What a category did not spend in a month: its monthly budget minus what was spent. When more was spent than budgeted, the surplus is negative.      |
| **Closed month**             | A month that has already ended. Only closed months change a category's balance.                                                                      |
| **Balance**                  | The margin, plus the surplus the category kept, minus what it overspent, plus or minus what it sent, received or moved. Shown in the plan as **Margin for the year**. |
| **Available until December** | What the category can still spend this year without leaving the plan: its balance, what is left of this month's budget and the budgets of the months still to come. |
| **In the plan**              | A category that has been added to the Year planner for that year. Only these categories have a balance.                                              |

## Turning it on

1. Open your **Profile**.
2. Find the **Experimental features** section.
3. Switch on **Use the Year planner**.

The setting only affects your own account and can be turned off at any time. Turning it off hides everything related to
the Year planner, but **your margins and surplus choices are kept**, so they come back exactly as they were if you turn it
on again.

## Where to find it

Once it is on, the Year planner appears in three places:

- **Budgets list**: a strip at the top sums up the current year (for example how many categories need attention and how
  much left the budget). **See the year** opens the full page.
- **Year to date** page: one card per category, with how much is available until December, month by month results and
  the math behind it. The **Plan the year** button here is where you set margins and surplus choices.
- **Monthly budget**: expand an expense category to see its year. Compact rows show a badge only when a planned category
  needs attention.

## What to read next

- [Planning the year](planning-the-year.md): adding categories, setting margins, choosing what happens to the surplus
  and moving money between categories.
- [How the math works](how-it-works.md): the exact rules MyFin follows every time a month closes.
- [Worked examples](examples.md): month by month examples with real numbers.
- [Reading the results](reading-the-results.md): what each number, colour and badge in the app means.
