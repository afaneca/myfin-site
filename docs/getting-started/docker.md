---
sidebar_position: 3
---

# Docker

MyFin publishes Docker images for the [API](https://github.com/afaneca/myfin-api/pkgs/container/myfin-api) and [web app](https://github.com/afaneca/myfin/pkgs/container/myfin) when version tags are pushed. The default Compose file uses `:latest` for both images. That tag can change with new releases, but it doesn't follow every commit on `main` or `master`.

## Pin a stable release

1. Open the [web app releases](https://github.com/afaneca/myfin/releases/latest) and check which [API version](https://github.com/afaneca/myfin-api/releases/latest) the web app requires.
2. Download `docker-compose.yml` from the web app's release tag. For example, [this Compose file](https://raw.githubusercontent.com/afaneca/myfin/refs/tags/10.13.0/docker-compose.yml) comes from web release `10.13.0`.
3. Replace `:latest` in the two MyFin `image` lines with the versions you chose. For example, web `10.13.0` works with API `5.9.0`.

   | Service | `image` value |
   | --- | --- |
   | `myfin-api` | `ghcr.io/afaneca/myfin-api:5.9.0` |
   | `myfin-frontend` | `ghcr.io/afaneca/myfin:10.13.0` |

4. From the directory containing `docker-compose.yml`, start MyFin.

   ```sh
   docker compose up
   ```

To update, check the release notes for changes to the Compose file, change the image tags to the new versions and run `docker compose up` again.
