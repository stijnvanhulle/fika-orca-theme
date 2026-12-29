# Kubb Studio theme for Orca

Dark and light themes for [Orca](https://orca.dev) based on the colors of [Kubb Studio](https://kubb.studio).

![Kubb Studio Dark and Light in Orca](images/cover.png)

## What it includes

| Contribution | Dark | Light |
| --- | --- | --- |
| App theme (interface and code colors) | Kubb Studio Dark | Kubb Studio Light |
| Terminal theme | Kubb Studio Dark | Kubb Studio Light |

## Palette

The values come from Kubb Studio's CSS custom properties (`--kubb-color-*`).

| Role | Dark | Light |
| --- | --- | --- |
| App canvas | `#1f1e1d` neutral-950 | `#f5f4ef` neutral-100 |
| Editor and cards | `#262624` neutral-900 | `#faf9f5` neutral-50 |
| Text | `#faf9f5` | `#141413` ink |
| Primary and links | `#ff9940` brand-light | `#bc4c00` orange |
| Focus ring | `#f58517` brand | `#f58517` brand |
| Success / warning / danger / info | `#05df72` / `#fdc700` / `#ff6467` / `#51a2ff` | `#016630` / `#894b00` / `#c10007` / `#155dfc` |

Every text and surface pair is at least 4.5:1 contrast, so Orca applies all of them.

## Install

1. In Orca, open **Settings → Plugins** and search for **Kubb Studio**.
2. Open **Settings → Appearance**. Pick **Kubb Studio Dark** as the dark theme and **Kubb Studio Light** as the light theme.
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
