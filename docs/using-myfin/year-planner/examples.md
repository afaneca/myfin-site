---
sidebar_position: 4
title: Worked examples
description: Month by month examples of the Year planner with real numbers.
---

# Worked examples

All the examples below use euros and round numbers, but the rules are the same for any currency and any amount. In every
table, **Balance** is the category's balance at the end of the month, after everything was applied.

## Groceries keeping its surplus

The simplest setup: a margin, and the surplus stays in the category.

```
Groceries
  Monthly budget: €500
  Margin: €300
  Surplus: Stays in the category
```

| Month    | Spent | Surplus | What happens                         | Balance |
|----------|------:|--------:|--------------------------------------|--------:|
| Start    |       |         | The year starts with the margin      |    €300 |
| January  |  €440 |    +€60 | Stays in Groceries                   |    €360 |
| February |  €620 |   −€120 | Taken from the balance               |    €240 |
| March    |  €480 |    +€20 | Stays in Groceries                   |    €260 |

The expensive February did not break the year: January's surplus and part of the margin paid for it.

---

## Groceries sending half to Entertainment

Same as above, but now half of every surplus goes to Entertainment.

```
Groceries
  Monthly budget: €500
  Margin: €300
  Surplus: Send part elsewhere
    50% → Entertainment
    The rest (50%) → Stays in the category

Entertainment
  Monthly budget: €100
  Margin: €0 (joined the plan by itself when Groceries started sending to it)
  Spends exactly €100 every month
```

| Month    | Groceries spent | Surplus | Sent to Entertainment | Stays in Groceries | Groceries balance | Entertainment balance |
|----------|----------------:|--------:|----------------------:|-------------------:|------------------:|----------------------:|
| Start    |                 |         |                       |                    |              €300 |                    €0 |
| January  |            €440 |    +€60 |                   €30 |                €30 |              €330 |                   €30 |
| February |            €620 |   −€120 |                    €0 |    −€120 (overspent) |            €210 |                   €30 |
| March    |            €480 |    +€20 |                   €10 |                €10 |              €220 |                   €40 |

Things to notice:

- **February sends nothing.** Only a positive surplus is split. The €120 overspent comes entirely out of Groceries' own
  balance.
- **March splits normally**, even though February overspent. Groceries' balance was still positive (€210), so there was
  nothing to pay back first.
- **Entertainment keeps what it receives.** Its €40 can be spent on top of its own monthly budgets.

### What the Year to date page shows on 15 April

Say Groceries has spent €200 of April's €500 so far.

```
  €220    Balance after March
+ €300    Left to spend this month (€500 − €200)
+ €4,000  Budgets of May to December (8 × €500)
= €4,520  Available until December
```

The card says **€4,520 available until December**, *"About €502/month for the 9 months left, counting April."*

In the **Plan the year** window, the same category shows **€520** as available: the balance plus what is left of April, on top of
the budgets still to come.

---

## Paying back before sending

When a category's balance goes below zero, later surplus first pays that back.

```
Clothes
  Monthly budget: €100
  Margin: €150
  Surplus: Send part elsewhere
    50% → Holidays
    The rest (50%) → Leaves the budget
```

| Month    | Spent | Surplus | Pays back | Sent to Holidays | Leaves the budget | Balance |
|----------|------:|--------:|----------:|-----------------:|------------------:|--------:|
| Start    |       |         |           |                  |                   |    €150 |
| January  |  €400 |   −€300 |           |               €0 |                €0 |   −€150 |
| February |   €20 |    +€80 |       €80 |               €0 |                €0 |    −€70 |
| March    |    €0 |   +€100 |       €70 |              €15 |               €15 |      €0 |
| April    |   €50 |    +€50 |        €0 |              €25 |               €25 |      €0 |

- **January**: the winter sales cost €300 more than the monthly budget. The margin covers €150, the balance ends at
  **−€150**. The category is now above its plan for the year (**Margin used up**).
- **February**: the €80 surplus goes entirely to paying back. Nothing is sent, nothing leaves.
- **March**: €70 of the €100 surplus finishes paying back. Only the remaining **€30** is split: €15 to Holidays, €15
  leaves the budget.
- **April**: the balance is back at zero, so the whole €50 is split.

Because the rest **leaves the budget**, Clothes never builds up a positive balance again. It only fills its holes.

---

## A category outside the plan

A category does not need to be in the plan to send part of its surplus. But without a plan it has no balance, so it never
pays anything back.

```
Restaurants (not in the plan)
  Monthly budget: €200
  Surplus: Send part elsewhere
    40% → Holidays
    The rest (60%) → Leaves the budget
```

| Month    | Spent | Surplus | Sent to Holidays | Leaves the budget |
|----------|------:|--------:|-----------------:|------------------:|
| January  |  €150 |    +€50 |              €20 |               €30 |
| February |  €260 |    −€60 |               €0 |              −€60 |
| March    |  €100 |   +€100 |              €40 |               €60 |

Compare with Clothes above: Restaurants overspent in February, but March still sends its full 40% to Holidays. The €60
overspent in February simply reduces what left the budget that month.

If Holidays receives from both Clothes (previous example) and Restaurants, it has received €40 from Clothes (€15 + €25)
and €60 from Restaurants (€20 + €40) in these months, **€100** in total, on top of its own margin and surplus.

---

## A big one-off expense

The Year planner is made for this case.

```
Car maintenance
  Monthly budget: €40
  Margin: €400 (new tyres expected this year)
  Surplus: Stays in the category
```

| Month    | Spent | Surplus | Balance |
|----------|------:|--------:|--------:|
| Start    |       |         |    €400 |
| January  |    €0 |    +€40 |    €440 |
| February |   €10 |    +€30 |    €470 |
| March    |  €450 |   −€410 |     €60 |

In March the monthly budget is blown by €410, and the monthly budget screen shows it as over budget. In the Year planner,
the car is still **€60 ahead** for the year: the tyres were planned.

On 1 April, the card shows **Fast pace**: the plan expected the margin to be used little by little through
the year, and almost all of it was used in March. That is not a problem, it is just a reminder that the category has
little slack left for the rest of the year.

---

## Changing the plan in June

Take the [Groceries example](#groceries-keeping-its-surplus), where everything stayed in Groceries. In June you decide
that half of Groceries' surplus should go to Entertainment, and save.

MyFin recalculates the whole year with the new plan. **January to May are also split**, as if the rule had always been
there:

- January's +€60 now sends €30 to Entertainment.
- March's +€20 now sends €10.

Groceries' balance after March drops from €260 to €220 and Entertainment's goes from €0 to €40, exactly as in the
[Groceries sending half to Entertainment](#groceries-sending-half-to-entertainment) example.

If you wanted to keep January to May as they were and only give Entertainment something from now on, a
[move by hand](planning-the-year.md#moving-money-by-hand) is the better tool.

---

## Giving away what is not needed

In October, Car maintenance (from the [big one-off expense](#a-big-one-off-expense)) still has a balance of €60 (it spent exactly its budget from April to September) and you know
the car will not need it this year. Open the category in **Plan the year**, choose **Move to another category**, and move
€60 to Holidays.

- Car maintenance: balance **€0**, with a line *Moved to Holidays, €60* in its account.
- Holidays: balance **+€60**, with a line *Received from Car maintenance, €60*.

Earlier months are not touched. If you change your mind, **Undo this move** and save.
