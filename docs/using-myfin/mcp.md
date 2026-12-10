---
sidebar_position: 9
title: AI apps (MCP)
description: Connect AI apps such as Claude or ChatGPT to MyFin, so you can ask about your finances and, if you allow it, add transactions.
---

# AI apps (MCP)

:::info Beta
Connecting AI apps is new and may still change. It is off for every user until they turn it on in their profile.
:::

MyFin includes an **MCP server**. MCP (Model Context Protocol) is the standard way for AI apps such as Claude, ChatGPT
or your own agents to work with other software. Once you connect one of them to MyFin, you can talk to your finances
in plain words:

- *"How much did I spend on groceries this year, compared to last year?"*
- *"Am I on track with my budget this month? Which categories are over?"*
- *"What's my net worth now, and how has it changed since January?"*
- *"Add an expense of €23.40 at the bakery today, paid with my checking account."*
- *"Raise next month's restaurant budget to €150."*

The app only sees what MyFin lets it see, through a fixed set of [tools](#tools). It signs in with the standard MCP
sign-in (OAuth): you approve it in the MyFin web app, it never sees your password, and you can disconnect it at any
time.

## Requirements

- **MyFin version**: MyFin API 5.7.0 and web app 10.11.0, or newer. Both need to be updated.
- **For apps that run in the cloud** (claude.ai, ChatGPT, the Claude and ChatGPT phone apps): these connect to your
  MyFin API from the internet, so the API must be **publicly reachable over HTTPS**.
- **For apps that run on your own computer** (Claude Code, Claude Desktop with a local setup, your own scripts): they
  only need to reach the API from that computer, so a local or private address works.

Whether you expose your API publicly is your decision. If you'd rather not, you can still use apps that run on your own
machine.

## Setting up the server

This part is for whoever runs the MyFin server. If you use an instance someone else runs, skip to
[Turning it on](#turning-it-on).

The MCP server is part of the MyFin API, so these are environment variables of the **API**, not of the web app. Two
of them are required:

| Setting          | Default | What it is                                                                                                                              |
|------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------|
| `MCP_PUBLIC_URL` | none    | The public address of your **API**, as apps will see it, e.g. `https://api.example.com`. Apps connect to `<MCP_PUBLIC_URL>/mcp`.        |
| `MYFIN_WEB_URL`  | none    | The public address of your **web app**, e.g. `https://myfin.example.com`. Apps send you there to approve them.                          |
| `MCP_ENABLED`    | `true`  | Set to `false` to turn MCP off for every user and hide it in the web app.                                                               |
| `MCP_ALLOWED_ORIGINS` | none | Only needed for apps that run in a browser tab, such as the MCP Inspector. A comma-separated list of extra origins allowed to call `/mcp`, e.g. `http://localhost:6274`. |

If `MCP_PUBLIC_URL` or `MYFIN_WEB_URL` is missing, MCP stays off, the API logs a warning when it starts, and users see a
note in their profile saying MCP isn't set up yet. A URL that is set but invalid stops the API from starting, so you
notice the mistake.

**Manual installation:** add them to the API's `.env` file (the same one described in
[Setting up the API](../getting-started/manual-installation/api-setup.md#initial-setup)), then restart the API:

```sh
# MCP (AI apps)
MCP_PUBLIC_URL=https://api.example.com
MYFIN_WEB_URL=https://myfin.example.com
# MCP_ENABLED=false # optional; turns MCP off for everyone
```

**[Docker](../getting-started/docker.md):** add them to the `environment:` section of the `myfin-api` service in your
`docker-compose.yml`, then restart that service (`docker compose up -d myfin-api`):

```yaml
services:
  myfin-api:
    environment:
      # ...your existing settings...
      - MCP_PUBLIC_URL=https://api.example.com
      - MYFIN_WEB_URL=https://myfin.example.com
```

The update also adds a few database tables. The Docker image creates them when the API starts; with a manual
installation, run `npm run db:deploy` as in any other upgrade.

### Behind a reverse proxy

- Pass these paths through to the API: `/mcp`, `/oauth/*` and `/.well-known/*`.
- Turn off response buffering for `/mcp`, since it can stream responses. With nginx:

  ```nginx
  location /mcp {
      proxy_pass http://myfin-api:3001;
      proxy_buffering off;
  }
  ```

- If the API is served under a path (for example `https://example.com/myfin-api`), apps also look for
  `/.well-known/oauth-authorization-server/myfin-api` and `/.well-known/oauth-protected-resource/myfin-api/mcp` at the
  **root** of the domain, so forward those to the API too.
- The web app's Docker image sends `Content-Security-Policy: frame-ancestors 'none'` and `X-Frame-Options: DENY`, so
  the page where you approve apps can't be embedded in another site. If a proxy in front of the **web app** rewrites
  headers, make sure it keeps these two. If you serve the web app some other way (your own nginx, a static host),
  add them there.
- Browser requests to `/mcp` from other sites are refused with `403`. Desktop, mobile and command-line apps don't
  send an `Origin` header and aren't affected. To use a browser-based tool, add its origin to `MCP_ALLOWED_ORIGINS`.

To check the setup, open `https://<your API>/.well-known/oauth-protected-resource/mcp` in a browser. It should show a
short JSON document that mentions your `MCP_PUBLIC_URL`.

## Turning it on

Each user turns MCP on for themselves:

1. Open **Profile** in the MyFin web app and expand **MCP**.
2. Switch on **Allow MCP connections**.
3. Read the confirmation and choose **Allow connections**.

The section then shows your **server address** (`<MCP_PUBLIC_URL>/mcp`), with a button to copy it. That is the
address you give to AI apps.

Turning it off later disconnects every app and revokes every token. Turning it back on does not bring them back.

## Connecting an app

When you add MyFin to an app, the app opens the MyFin web app in your browser. Sign in if needed, and you'll see which
app is asking. Leave **Allow changes** unticked if the app should only read your data, then choose **Allow**.

### claude.ai, Claude Desktop and the Claude phone apps

1. In Claude, open **Settings → Connectors** and choose **Add custom connector**.
2. Give it a name (for example *MyFin*) and paste your server address.
3. Choose **Connect** and approve the app in MyFin.

Connectors added in claude.ai are also available in the Claude Desktop and phone apps. Since Claude connects from the
internet, your API must be publicly reachable over HTTPS.

### ChatGPT

ChatGPT can use custom MCP servers on some plans. OpenAI has moved this option around a few times. At the time of
writing it is under **Plugins → + → Add custom MCP server**; in older versions it was under **Settings → Apps &
Connectors → Advanced → Developer mode**, then **Create**. Paste your server address, choose **OAuth** as the
authentication method, and approve the app in MyFin. If you can't find the option, check
[OpenAI's help center](https://help.openai.com) for your plan.

Like Claude, ChatGPT connects from the internet, so your API must be publicly reachable over HTTPS.

### Claude Code

```sh
claude mcp add --transport http myfin https://api.example.com/mcp
```

Then type `/mcp` in Claude Code, pick **myfin** and sign in. Claude Code runs on your computer, so a local address
such as `http://localhost:3001/mcp` also works.

### Other apps and your own agents

- Apps that support remote MCP servers over HTTP with OAuth work the same way: give them the server address.
- Apps that only support local (stdio) servers can use a bridge such as
  [`mcp-remote`](https://www.npmjs.com/package/mcp-remote): `npx mcp-remote https://api.example.com/mcp`.
- For scripts and agents that can't do the browser sign-in, create a **manual token** in **Profile → MCP → Manual
  tokens**. Choose a name and an access level, copy the token (it is shown only once), and send it with every request
  as an `Authorization: Bearer <token>` header. Manual tokens don't expire; revoke them in Profile when you no longer
  need them.

To try the server by hand, run `npx @modelcontextprotocol/inspector` and connect to your server address.

## Full access or read only

Every connected app and manual token has an access level, which you can change at any time in **Profile → MCP**:

- **Read only**: the app can use the read tools only. It doesn't even see the tools that change data, and if it tries
  one anyway, MyFin refuses it.
- **Full**: the app can also use the tools that change data.

New apps start as read only unless you tick **Allow changes** when approving them. A change of access level applies to
the app's next request, although some apps only refresh their list of tools after a minute or when you reconnect.

Use the bin icon next to an app or token to disconnect it right away.

## Tools

These are everything an app can do in MyFin. Amounts are in your currency, as decimals.

### Reading your data

| Tool                              | What it gives the app                                                                                         |
|-----------------------------------|---------------------------------------------------------------------------------------------------------------|
| `get_overview`                    | A summary: currency, net worth, this month's income, expenses and balance, the last 6 months, and record counts |
| `list_accounts`                   | Your accounts with type, status and current balance                                                           |
| `list_categories_entities_tags`   | Every category, entity (payee or payer) and tag, with the ids other tools use                                 |
| `search_transactions`             | Transactions matching a text, newest first, optionally in one month                                           |
| `get_category_month_transactions` | Every transaction of one category in one month                                                                |
| `list_budgets`                    | Monthly budgets with planned income, expenses, balance and savings rate                                       |
| `get_budget`                      | One month's budget by category: planned and actual amounts and 12-month averages                              |
| `get_year_planner`                | The [Year planner](year-planner/index.md) for a year: planned vs actual, margins, surplus routes and moves     |
| `get_month_breakdown`             | Where the money went (and came from) in one month, per category                                              |
| `get_category_trend`              | Monthly totals over time for one category, entity or tag                                                      |
| `get_yearly_totals`               | One year's income and expenses, per category, entity and tag                                                  |
| `get_net_worth`                   | Month-end balances over time and projected balances from open budgets                                         |
| `get_investments`                 | Investment assets with their value, invested amount and returns                                               |
| `list_goals`                      | [Goals](goals.md) with target, amount funded, priority and due date                                           |
| `suggest_category`                | What your [rules](rules.md) would assign to a transaction that doesn't exist yet. Changes nothing              |

### Changing your data (Full access only)

| Tool                     | What it does                                                                                                |
|--------------------------|-------------------------------------------------------------------------------------------------------------|
| `create_transaction`     | Adds one expense, income or transfer                                                                        |
| `update_transaction`     | Changes fields of one transaction, keeping the rest                                                         |
| `delete_transaction`     | Deletes one transaction and reports what was deleted                                                        |
| `create_category`        | Adds one category                                                                                           |
| `create_entity`          | Adds one entity (payee or payer)                                                                            |
| `create_tag`             | Adds one tag                                                                                                |
| `set_budget_values`      | Sets the planned expenses or income of categories in one open monthly budget                                |
| `set_year_plan_category` | Year planner: sets one category's yearly margin and whether it keeps unspent money                          |
| `set_year_plan_route`    | Year planner: adds, changes or removes one surplus route                                                    |
| `move_year_plan_money`   | Year planner: moves money from a category's yearly balance to another category, or out of the plan          |
| `update_asset_value`     | Records an investment asset's value for a month                                                             |
| `preview_transaction_import` | Shows what importing several transactions into one account would add, with rule suggestions, likely duplicates and the balance after. It runs the import and undoes it, so nothing changes |
| `import_transactions`    | Adds up to 100 transactions to one account at once. Either all of them are added or none                    |

Each change touches one record (except imports, below), and goes through the same checks as the web app: an app can only see and change your
own data, closed budgets stay closed, and the Year planner tools only work when the Year planner is turned on (and keep
every other margin, route and move as you left them). Apps are also told to confirm anything ambiguous with you before
changing it.

### Importing several transactions

You can paste a list of transactions, or a screenshot of your banking app, into an app like Claude and ask it to add
them to MyFin. The app reads the rows itself, then:

1. Calls `preview_transaction_import`, which runs your [rules](rules.md) like the import in the web app and flags rows
   that look like a transaction already in MyFin (same amount and account, within a day and a half) or that repeat an
   earlier row, as when two screenshots overlap. It also shows each account's balance now and after the import.
2. Shows you the result as a table and asks you to confirm. Check the dates, amounts and account here, especially for
   rows read from a screenshot.
3. Calls `import_transactions`. Likely duplicates are skipped unless you ask to include them. The app gets back the id
   of every transaction it added, so it can undo a mistake with `delete_transaction`.

**Checking the balance.** If your screenshot shows the account's balance, or you tell the app what it is, the app passes
it along and MyFin compares it with what the account's balance would be after the import. If they differ, the app tells
you by how much, and you can look for what's missing: transactions cut off the screenshot, pending ones, rows flagged as
duplicates that are actually new, or transactions on other dates. The app won't add anything on its own to make them
match. Use the balance your banking app shows today, not one from an older statement: MyFin compares it with the
balance up to now, so future-dated transactions don't count, just like in the account's balance in MyFin. The preview's
balances come from running the import and undoing it, so they're exactly what the import will give.

Imported rows are saved on their date the same way as a transaction you add in the web app.

Both import tools need Full access, since the preview runs the import and then undoes it. When you tell the app a
flagged row is a different transaction, that only covers the transaction it was flagged against, so if an import is
retried after a failure or timeout, rows the first attempt already saved are skipped. Duplicate matching is best effort, though: in rare cases a retry can still add a row again, and the assistant gets the id of every transaction it created, so it can delete one. Each import is one line in the API log, with the account and how many rows were added and skipped.

### What apps can never do

- Delete accounts, categories, entities, tags, budgets or investment assets.
- Edit or delete categories, entities and tags (only create them).
- Import files, or back up or restore your data.
- Change your password, user settings or anything about the server.
- Act on another user's data.

## Privacy and security

- Apps only get the data their tools return, and only while connected. Revoking an app stops it immediately.
- MyFin stores tokens only in a hashed form, so a database leak doesn't reveal working tokens. App sign-ins last an
  hour and are renewed automatically while you keep the app connected.
- Every change made through MCP is written to the API log, with the tool, the user, the app and the id of the record
  that changed, but no amounts or descriptions. For example:

  ```
  MCP write: tool=create_transaction outcome=ok user=jane (id 3) connection="Claude" (grant 12) record=transaction 4821
  ```

- Remember that what an AI app reads may be sent to that app's provider, under that provider's terms.

## Troubleshooting

<details>
<summary>There is no MCP section in my profile</summary>

The server has MCP turned off (`MCP_ENABLED=false`), or it runs a MyFin version without MCP. Ask whoever runs the
server.

</details>

<details>
<summary>My profile says "MCP isn't set up on this server yet"</summary>

`MCP_PUBLIC_URL` or `MYFIN_WEB_URL` isn't set. Set both as described in [Setting up the server](#setting-up-the-server)
and restart the API. The API log shows which one is missing when it starts.

</details>

<details>
<summary>The app can't connect, or the sign-in never starts</summary>

- Check that `https://<your API>/.well-known/oauth-protected-resource/mcp` opens from outside your network (for example
  on your phone, with Wi-Fi off). Cloud apps need that.
- Check that the address uses HTTPS with a valid certificate.
- Check that your reverse proxy passes `/mcp`, `/oauth/*` and `/.well-known/*` to the API.
- Check that the server address you pasted ends in `/mcp`.

</details>

<details>
<summary>I see "MyFin could not connect this app" instead of the approval page</summary>

The app sent a request MyFin can't accept (for example without PKCE, or for another server's address). The page says
why. When the app is known to MyFin, there is a link back to it, so you can return and try again. MyFin never sends
you back to an app automatically after an error like this.

</details>

<details>
<summary>The approval page says apps can only be approved with MyFin open in its own tab</summary>

The page was opened inside a frame of another site. Open the web app directly in a tab and connect the app again.

</details>

<details>
<summary>After approving, I end up on the wrong page or a page that doesn't load</summary>

`MYFIN_WEB_URL` doesn't match the address you use to open the web app. Fix it and restart the API.

</details>

<details>
<summary>The app says it has read-only access, or a change was refused</summary>

The app is set to **Read only**. Switch it to **Full** in **Profile → MCP** if you want it to make changes. Some apps
only notice after a minute or after reconnecting.

</details>

<details>
<summary>A Year planner tool says the Year planner is turned off</summary>

Turn it on in **Profile → Experimental features**. See [Year planner](year-planner/index.md).

</details>
