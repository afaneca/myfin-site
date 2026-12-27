---
sidebar_position: 1
---

# Setting up the API

:::caution[Use a release tag]

A plain `git clone` or a `git pull` on `main` gets the latest development code, which may be unstable. For a stable installation, choose a tag from the [API releases](https://github.com/afaneca/myfin-api/releases/latest). If you also use the web app, check its [release notes](https://github.com/afaneca/myfin/releases/latest) for the minimum API version.

:::

## Initial Setup

1. Clone the API on your server. Replace `5.9.0` with your chosen release tag.

```sh
git clone --branch 5.9.0 https://github.com/afaneca/myfin-api.git
cd myfin-api
```

2. Create an `.env` file in the root directory with the following structure (you can use `.env.example` as a starting point):
````sh
# DB
DB_NAME=XYZ # a new DB will be created with this name if it doesn't exist already
DB_USER=XYZ
DB_PW=XYZ
DB_HOST=localhost
DB_PORT=1234
DATABASE_URL="mysql://${DB_USER}:${DB_PW}@${DB_HOST}:${DB_PORT}/${DB_NAME}?schema=public"

# EMAIL (Optional, used for the password recovery flow)
SMTP_HOST="XYZ"
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER="XYZ"
SMTP_PASSWORD="XYZ"
SMTP_FROM="xyz@xyz.com"

# CUSTOM OPTIONS
LOGGING="false" # THINK TWICE ABOUT ENABLING IN PROD
BYPASS_SESSION_CHECK="false" # DO NOT ENABLE IN PROD
ENABLE_USER_SIGNUP=true
MARKET_DATA_ENABLED=true # optional; set to `false` to turn off market prices for investments (no requests to Yahoo Finance)
PORT=3001 # optional; defines the port where the app will be running (defaults to `3001`)
````
3. Install the required dependencies:
```sh
npm ci
```
4. Generate the DB schema:
````sh
npm run db:deploy
````
5. Run the NodeJS project:
````sh
npm run start
````

You can also run the project through tools like `pm2`, using `/dist/server.js` (after compiling the code) as the entry point for the app.

:::caution

You need to make sure the api endpoint is **publicly accessible** over the internet, so that it can be used by the web and mobile apps.

:::

Now, you're ready to setup and connect your api instance to the frontend of your choosing (you can find the android app [here](https://github.com/afaneca/myfin-android) and the web app [here](https://github.com/afaneca/myfin))!

## Updating

1. In the `myfin-api` directory, fetch the tags and switch to the [release](https://github.com/afaneca/myfin-api/releases/latest) you want. Replace `5.9.0` with the new tag. Git calls this a *detached HEAD* because you're on a specific version.

```sh
git fetch --tags
git switch --detach refs/tags/5.9.0
```

2. Update the dependencies
````sh
npm ci
````
3. Update the DB schema:
````sh
npm run db:deploy
````
4. Restart/reload the app

## Troubleshooting
### Migrating from 4.8.0 and earlier
If you're migrating from a pre-5.0.0 version of the platform, you can keep all your data, by reusing the same DB schema. All you got to do is replace the command in step 5) with this two:
````sh
npx prisma db push --accept-data-loss
````
````sh
npx prisma migrate resolve --applied 0_init
````