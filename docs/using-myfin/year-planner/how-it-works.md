---
sidebar_position: 3
title: How the math works
description: The exact rules the Year planner follows when a month closes, and how the available amount is calculated.
---

# How the math works

This page explains, step by step, what MyFin does with your numbers. You do not need any of it to use the Year planner,
but it answers the "why does it say that?" questions.

## What counts as spending

The Year planner uses exactly the same numbers as your monthly budgets: for each expense category, the **amount budgeted**
for the month and the **amount spent** in that month. Anything that counts as spending in the monthly budget (including
transfers into accounts excluded from budgets, like a loan repayment) counts here too.

The difference between the two is the month's **surplus**:

```
Surplus = Budgeted for the month − Spent in the month
```

A positive surplus means money was left. A negative surplus means the category overspent.

## Only closed months count

A category's balance only changes when a **month ends**. The month in progress never moves the balance, because its
surplus is not known yet: a category €200 under budget on the 10th may well be over budget on the 30th.

The current month is still shown, but separately, as **Left to spend this month**. On the monthly budget, the current
month only shows where its surplus will go, marked *"Applied when the month closes."*

:::note Months without a budget
If you did not create a budget for a month, that month is **skipped**: it does not add to or take from any balance, and
whatever was spent in it does not count for the year. The month strip marks it as *"No budget: does not count for the
year."* For months still to come that have no budget yet, MyFin uses your latest budget as an estimate, marked with ≈.
:::

## What happens when a month closes

MyFin goes through the closed months **in calendar order**, January first. For each month, it handles every budget
category like this.

### For a category in the plan

1. **Work out the surplus** (budget minus spending).
2. **If the surplus is negative** (overspent), the whole amount is taken from the category's balance. Nothing is sent
   anywhere. The balance can go below zero.
3. **If the surplus is positive and the balance is below zero**, the surplus first **pays back** the negative balance,
   up to zero.
4. **What is left after paying back** is split according to the category's surplus choices:
   - each destination gets its percentage;
   - the rest **stays** in the category's balance, or **leaves the budget**, depending on the choice.

### For a category not in the plan

A category outside the plan has **no balance** and no memory from month to month.

1. **If the surplus is positive**, it is split by the category's destinations (if it has any), and the rest leaves the
   budget.
2. **If the surplus is negative**, the overspending also "leaves the budget": it reduces the money that left the budget
   that month. Nothing is sent and there is nothing to pay back later.

### At the end of the month

Money sent by all categories **arrives at the same time**, after every category was handled. It is added to each
destination's balance. Money received is **never sent on again**, not in that month and not later, so there are no
chains and no loops.

## Paying back comes first

This is the rule people find least obvious, so here it is on its own.

When a category in the plan has a **negative balance** (it spent more than its budgets plus its margin so far), a good month
does not split its surplus straight away. It first fills the hole. Only once the balance is back to zero does anything get
sent or leave the budget.

> **Example:** Clothes ends February with a balance of **−€70**. In March it has a surplus of **€100**, and it is set to
> send 50% to Holidays.
>
> - €70 pays back the negative balance, which is now €0.
> - The remaining €30 is split: €15 goes to Holidays, €15 follows the rest choice.
>
> Holidays gets €15, not €50.

If the balance is still positive (the category overspent, but its margin covered it), there is nothing to pay back, and the
whole surplus is split as usual. See the [Groceries example](examples.md#groceries-sending-half-to-entertainment).

## Rounding

Amounts sent are **rounded down to the cent**. Any cent left over by the rounding stays with the category that sent it.

> **Example:** a surplus of €0.25 split 50% to another category sends €0.12. The other €0.13 is the rest.

## Moves by hand

Moves you make in the [Plan the year](planning-the-year.md#moving-money-by-hand) window are applied **after** all the closed
months: the amount is taken from the source's balance and added to the destination's balance (or taken out of the budget).

## What "Available until December" means

For a category in the plan, the **Year to date** page shows how much it can still spend this year without leaving the plan:

```
Available until December =
      Margin
    + Surplus kept from closed months
    − Overspending in closed months
    + Received from other categories
    ± Moves by hand
    + Left to spend this month          (can be negative)
    + Budgets of the months still to come
```

It also divides that amount by the months left (counting the current one), to give you a rough monthly figure:
*"About €502/month for the 9 months left, counting April."*

Once the year is over, the same number is shown as **Left over at the end of the year**.

:::note Two places, two numbers
The **Plan the year** window shows the same calculation **without** the budgets of the months still to come. There, the
number is the extra the category has **on top of** its remaining budgets. The Year to date page shows everything the
category can still spend, budgets included.
:::

## Are you on pace?

From January to November, each planned category gets a **pace**. In December, and for years already over, there is no pace.

| Pace                | When                                                                                                      |
|---------------------|-----------------------------------------------------------------------------------------------------------|
| **On pace**         | Spending so far is in line with what the plan expected by today.                                         |
| **Fast pace**       | Spending so far is above what the plan expected by today, by more than 5% of the year's total (all monthly budgets plus the margin and what was received). |
| **Margin used up**  | The balance plus what is left of this month is below zero.                                                |

**What the plan expected by today** is:

- the budgets of the closed months, plus
- the share of the current month's budget that matches the days already gone, plus
- the share of the margin that matches the part of the year already gone.

> **Example:** on 15 April, with a €500 monthly budget and a €300 margin, the plan expects about €1,500 (January to
> March) + €233 (14 of April's 30 days) + €86 (about 28% of the year) = **€1,819**. Fast pace starts once spending is about 5%
> of €6,300 (€315) above that, so above roughly **€2,134**.

The margin is spread evenly over the year on purpose. Using it all in the first months is fine if the spending really
happened then (the tyres, the holiday), but it shows as **Fast pace** so you notice it.

## Changing the plan mid-year

MyFin does not store balances. Every time you open the Year to date page, it **recalculates the whole year from January**
with the plan as it is now.

This means that when you change a margin or a surplus choice in June and click **Save**, the new plan applies to **every
closed month of the year**, not just from June onwards. For example, if you add "send 50% to Entertainment" to Groceries in
June, the surplus Groceries had in January to May is also split, and Entertainment receives its share of those months too.

The same goes for your data: if you add a forgotten transaction to February, or change February's budget, February's
surplus changes and everything after it is recalculated.

If you want a change to affect only what is left of the year, use a [move by hand](planning-the-year.md#moving-money-by-hand)
instead: it moves balance that already exists, without rewriting earlier months.

## A new year

Each year is planned on its own. The balance a category ended the year with does **not** carry over: on 1 January the
balance is back to the margin. The plan itself (margins and surplus choices) is copied from the previous year until you
save a new one. See [A new year](planning-the-year.md#a-new-year).
