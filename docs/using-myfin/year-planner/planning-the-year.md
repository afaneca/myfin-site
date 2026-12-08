---
sidebar_position: 2
title: Planning the year
description: Add categories to the Year planner, set their margins, choose what happens to the surplus and move money between them.
---

# Planning the year

Everything about the Year planner is set in one place: the **Plan the year** window. Open the **Year to date** page (from
the Budgets list, **See the year**) and click **Plan the year**.

The window has two sides:

- on the left, the list of your categories, split into **In the plan** and **Not in the plan**, with a search box;
- on the right, the details of the category you picked: its margin, its balance for the year and what happens to its
  surplus.

At the top, **Total margin** adds up the margins of every category in the plan, and **Surplus with a destination** counts how
many categories send their surplus somewhere else or let it leave the budget.

Nothing is saved until you click **Save**. While you edit, the window shows how many changes are not saved yet, and
blocks saving while a category still has an error (see [Rules the window checks](#rules-the-window-checks)).

:::note Which categories can take part
Only **active** categories that are **not excluded from budgets** appear in the window. Categories excluded from budgets
(for example an investment or savings category) stay out of the Year planner on purpose: money you put aside or invest is
tracked by [Investments](../investments.md) and [Goals](../goals.md), not by budgets.
:::

## Adding a category to the plan

Pick a category from **Not in the plan** and give it a margin. The category moves to **In the plan**.

A category also joins the plan by itself, with a **margin of 0**, when:

- another category starts sending part of its surplus to it, or
- you choose **Stays in the category** for its own surplus, or
- you move money to it by hand.

A margin of 0 is perfectly normal. It means "this category gets no extra money for the year, but I want it to keep what
it does not spend, and to see how its year is going".

To take a category out, open it and click **Remove from the plan**. This also removes any rule in other categories that
sends surplus to it, and any move by hand to or from it.

## Setting the margin

The **margin** is extra money for the year, on top of the category's monthly budgets. Under the category's name, the
window shows **Monthly budgets for 2026** (or whichever year you are planning): the total of that year's monthly budgets,
so you can see what the margin comes on top of.

> **Example:** Car maintenance has a monthly budget of €40 (€480 a year). You know the car needs new tyres this year, which
> will cost around €400. Give Car maintenance a margin of €400. The category can now spend €880 this year without leaving
> the plan, even though the tyres will blow one month's budget by far.

The margin must be a positive amount with at most two decimals (or 0).

You can **change the margin during the year**. Open the category, click the **Edit margin** button (pencil) and choose **Change amount**. The new
margin replaces the old one for the **whole year**, as if it had been set like that from January (see
[Changing the plan mid-year](how-it-works.md#changing-the-plan-mid-year)).

## Choosing what happens to the surplus

When a month closes with money left in a category, the window asks: **"When a month closes with money left over, what
happens to the surplus?"** There are three answers.

### Stays in the category

The surplus is added to the category's balance and can be spent later in the year. This is the usual choice for
categories with irregular spending. Choosing it adds the category to the plan (with margin 0 if it had none).

### Leaves the budget

The surplus is not kept. This is how monthly budgets have always worked in MyFin: what you did not spend in a month is
simply money you did not spend, and the category starts the next month with its normal budget only.

A category in the plan that lets its surplus leave still has a margin and still pays for overspending from its balance.
It just does not build up a balance from good months (except to pay back what it overspent before, see
[Paying back comes first](how-it-works.md#paying-back-comes-first)).

### Send part elsewhere

Part of the surplus goes to one or more **other categories**, by percentage. For each destination you pick a category and
a whole percentage (from 1 to 100). Add more with **Another destination**.

What is not sent is shown as **The rest (X%)**, and you choose whether the rest **Stays in the category** or **Leaves the
budget**.

> **Example:** Groceries sends **50%** of its surplus to Entertainment, and the rest stays in Groceries. In a month where
> Groceries has €60 left, €30 goes to Entertainment and €30 stays in Groceries.

A few things to know about sending:

- **The destination joins the plan by itself** with margin 0, if it was not in it already. Money sent to a category has to
  land somewhere, and that somewhere is the destination's balance.
- **A category does not need to be in the plan to send.** For example, Restaurants can stay out of the plan and still send
  40% of its surplus to Holidays. The rest of its surplus leaves the budget, as usual.
- **Money received is never sent again.** If Groceries sends to Entertainment and Entertainment sends to Holidays, the
  money Entertainment received from Groceries stays in Entertainment. Only Entertainment's own surplus goes on to
  Holidays. This keeps the money from going round in circles.
- **Only a positive surplus is sent.** A month where the category overspent sends nothing.
- **Overspending is paid back first.** If the category's balance is negative, the surplus first pays that back, and only
  what is left is split. See [Paying back comes first](how-it-works.md#paying-back-comes-first).

## Moving money by hand

Sometimes you know mid-year that a category will not need all its balance. Open the category, click the **Edit margin** button and choose
**Move to another category**. Enter an amount (up to what is available) and pick where it goes:

- **another category**, which then joins the plan if it was not in it, or
- **Out of the budget**, if you no longer want that money to be planned at all.

Each move is listed in the category's account with its date, as **Moved to**, **Received from** or **Moved out of the
budget**, and can be undone with **Undo this move**. Like every other change, moves only count once you click **Save**.

:::tip Margin change or move?
**Changing the margin** rewrites the plan for the whole year: the category always had that margin. **A move** is a one-off
transfer of balance that already exists, and also gives the money to another category. Use a move when you want to say
"this category had too much, give part of it to that one".
:::

Moves belong to the year they were made in. They are not copied to the next year.

## The category's account

When you pick a category that is in the plan, the window shows its account for the year under **Margin for the year**:

| Line                              | What it is                                                                              |
|-----------------------------------|-----------------------------------------------------------------------------------------|
| **Margin set**                    | The margin you gave the category for the year.                                          |
| **Surplus kept**                  | What it did not spend in closed months and kept (after sending its share elsewhere).    |
| **Spent above the monthly budgets** | What it overspent in closed months.                                                    |
| **Received from other categories** | Surplus other categories sent to it.                                                   |
| **Moved to / Received from / Moved out of the budget** | Each move by hand, with its date.                                    |
| **Left to spend this month**      | What is left of the current month's budget (negative if the month is already over).    |
| **Available until December**      | The sum of all the lines above.                                                         |

In this window, **Available until December** is the extra the category has **on top of the budgets of the months still to
come**. The [Year to date page](reading-the-results.md) also adds those future budgets, so its number is bigger.

When the amount is negative, the window says how much more than the plan allows has already been spent.

## Rules the window checks

You cannot save while any of these is broken. The category in question is marked, and the button tells you how many
categories to fix.

- Each percentage must be a **whole number from 1 to 100**.
- Each part must have a **destination**.
- Each destination can appear **only once** per category.
- A category cannot send **more than 100%** in total.
- The margin must be a **positive amount with at most two decimals**.

## A new year

When you open a year that has no plan saved yet, MyFin uses the **plan of the most recent earlier year** (margins and
surplus choices, not moves) and says so: *"This plan comes from 2026. Save it to use it in 2027."* The Year to date page
already uses that plan, so you are never left without one. Save it, as it is or after changes, to make it the new year's
own plan.

Every year starts fresh: the balance a category ended the previous year with is **not** carried over. A new year starts
with the margin only.

## Editing from two places

If the plan is changed somewhere else (another tab or another device) while you have the window open, saving is refused
with *"The plan was changed somewhere else"*. MyFin loads the latest version so you can check your changes and save
again. Nothing is overwritten by accident.
