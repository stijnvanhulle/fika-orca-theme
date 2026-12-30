# Fika for Orca

Dark and light themes for [Orca](https://orca.dev): warm neutrals with a single orange accent.

![Fika Dark and Light in Orca](images/cover.png)

## What it includes

| Contribution | Dark | Light |
| --- | --- | --- |
| App theme (interface and code colors) | Fika Dark | Fika Light |
| Terminal theme | Fika Dark | Fika Light |

## Screenshots

| Fika Dark | Fika Light |
| --- | --- |
| ![Chat in Fika Dark](images/screenshots/dark-chat.png) | ![Chat in Fika Light](images/screenshots/light-chat.png) |
| ![Editor in Fika Dark](images/screenshots/dark-editor.png) | ![Editor in Fika Light](images/screenshots/light-editor.png) |
| ![Terminal in Fika Dark](images/screenshots/dark-terminal.png) | ![Terminal in Fika Light](images/screenshots/light-terminal.png) |

## Palette

| Role | Dark | Light |
| --- | --- | --- |
| Chat, editor and terminal | `#1a1918` | `#ffffff` |
| Sidebars and tab strip | `#1f1e1d` neutral-950 | `#f5f4ef` neutral-100 |
| Composer and cards | `#262624` neutral-900 | `#faf9f5` neutral-50 |
| Text | `#e8e6dc` neutral-200 | `#3d3d3a` neutral-700 |
| Strong text | `#ffffff` | `#262624` neutral-900 |
| Borders | `#dedcd1` at 15% | `#1f1e1d` at 12% |
| Primary and links | `#f58517` | `#bc4c00` |
| Focus ring | `#f58517` | `#bc4c00` |
| Success / warning / danger / info | `#05df72` / `#fdc700` / `#ff6467` / `#51a2ff` | `#016630` / `#894b00` / `#c10007` / `#155dfc` |
| Code: keywords / types / functions / strings | `#ff7b72` / `#79c0ff` / `#d2a8ff` / `#a5d6ff` | `#cf222e` / `#0550ae` / `#8250df` / `#0a3069` |

Every text and surface pair is at least 4.5:1 contrast, so Orca applies all of them.

## Install

1. In Orca, open **Settings → Plugins** and search for **Fika**.
2. Open **Settings → Appearance**. Pick **Fika Dark** as the dark theme and **Fika Light** as the light theme.
3. Pick the matching terminal theme in the same place.

## Develop

```bash
orca plugin validate .
```

```bash
orca plugin dev watch .
```

The watch command loads this folder as a development plugin and reloads it on save.

## Release

Releases use [Changesets](https://github.com/changesets/changesets). Do not edit the version by hand.

1. Describe each change that users will notice, and commit the new file in `.changeset/` with the change:

   ```bash
   pnpm install
   ```

   ```bash
   pnpm changeset
   ```

2. When the change is on `main`, the Release workflow opens a pull request named `ci(changesets): version packages`. It sets the version in `package.json` and `orca-plugin.json`, and updates `CHANGELOG.md`.
3. Merge that pull request. The workflow tags the commit `v<version>` and creates the GitHub release. Orca finds the new version through the tag.

## License

MIT
