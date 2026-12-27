---
sidebar_position: 2
---

# Setting up the web app

:::caution[Use a release tag]

A plain `git clone` or a `git pull` on `master` gets the latest development code, which may be unstable. For a stable installation, choose a tag from the [web app releases](https://github.com/afaneca/myfin/releases/latest). Check the release notes for the minimum API version and update your API first if needed.

:::

## Initial Setup

1. Clone the web app on your server. Replace `10.13.0` with your chosen release tag.

```sh
git clone --branch 10.13.0 https://github.com/afaneca/myfin.git
cd myfin
```

2. At the root directory, create a new `.env` file (you can use the provided `.env.example` as a starting point). There, you need to set the URL endpoint to your API instance.
````sh
VITE_MYFIN_BASE_API_URL=https://api.querty.xyz/; # PUT YOUR API INSTANCE BASE URL HERE
````
3. Install the dependencies
````sh
npm install
````
4. Build the app
````sh
npm run build
````
5. Make the necessary web server changes to set a custom document root for the domain:
````
<PROJECT_ROOT>/dist
````

## Updating

1. In the `myfin` directory, fetch the tags and switch to the [release](https://github.com/afaneca/myfin/releases/latest) you want. Replace `10.13.0` with the new tag. Git calls this a *detached HEAD* because you're on a specific version.

```sh
git fetch --tags
git switch --detach refs/tags/10.13.0
```

2. Install the dependencies
````sh
npm install
````
3. Build the app
````sh
npm run build
````
