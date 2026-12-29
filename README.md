# Kubb theme for Orca

Dark and light themes for [Orca](https://orca.dev) in the [Kubb](https://kubb.dev) style: warm neutrals and Kubb orange.

![Kubb Dark and Light in Orca](images/cover.png)

## What it includes

| Contribution | Dark | Light |
| --- | --- | --- |
| App theme (interface and code colors) | Kubb Dark | Kubb Light |
| Terminal theme | Kubb Dark | Kubb Light |

## Palette

The values come from Kubb's design tokens (`--kubb-color-*`).

| Role | Dark | Light |
| --- | --- | --- |
| Sidebars and tab strip | `#1f1e1d` neutral-950 | `#f5f4ef` neutral-100 |
| Main panel and editor | `#262624` neutral-900 | `#faf9f5` neutral-50 |
| Text | `#e8e6dc` neutral-200 | `#3d3d3a` neutral-700 |
| Strong text | `#ffffff` | `#262624` neutral-900 |
| Borders | `#dedcd1` at 15% | `#1f1e1d` at 12% |
| Primary and links | `#ff9940` brand-light | `#bc4c00` orange |
| Focus ring | `#ff9940` at 25% | `#bc4c00` at 25% |
| Success / warning / danger / info | `#05df72` / `#fdc700` / `#ff6467` / `#51a2ff` | `#016630` / `#894b00` / `#c10007` / `#155dfc` |

Every text and surface pair is at least 4.5:1 contrast, so Orca applies all of them.

## Install

1. In Orca, open **Settings → Plugins** and search for **Kubb**.
2. Open **Settings → Appearance**. Pick **Kubb Dark** as the dark theme and **Kubb Light** as the light theme.
3. Pick the matching terminal theme in the same place.

## Develop

```bash
orca plugin validate .
```

```bash
orca plugin dev watch .
```

The watch command loads this folder as a development plugin and reloads it on save.

## License

MIT
