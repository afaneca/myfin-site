---
sidebar_position: 1
---

# Starting point

MyFin is **self-hosted**. Both the [Android app](https://github.com/afaneca/myfin-android) and the [web app](https://github.com/afaneca/myfin) connect to an [API](https://github.com/afaneca/myfin-api) that you run on your own server.

:::caution[Use stable releases for everyday use]

A plain `git clone` or a `git pull` on the default branch gives you the latest development code. The API's `main` and the web app's `master` can include unfinished changes and may be unstable.

For a stable installation, choose a release tag for the [API](https://github.com/afaneca/myfin-api/releases/latest) and another for the [web app](https://github.com/afaneca/myfin/releases/latest). They have separate version numbers. Check the web release notes for the minimum API version before you install or update.

:::

- [Docker Compose](./docker.md) runs the API and web app together using prebuilt images.
- [Manual installation](./manual-installation/index.md) walks you through setting up the API and your choice of client.
