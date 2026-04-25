# 回転寿司 — 諸行無常

> ゆく河の流れは絶えずして、しかももとの水にあらず。
> — 鴨長明『方丈記』

Tシャツに印字された QR コードから到達する、ASCII アートで描かれた回転寿司。
皿は廻り、ネタは流れ、客はやがて帰る。

## Demo

https://ta1m1kam.github.io/kaiten-sushi/

## Stack

- **Bun** — package manager / runtime
- **Vite 6** — build
- **SolidJS** + **TypeScript** — fine-grained reactivity
- **UnoCSS** (`presetUno` + `presetTypography` + `presetIcons`)
- **GitHub Actions** → **GitHub Pages**
- **Yu Mincho** × **JetBrains Mono** — 和欧混植

## Develop

```sh
bun install
bun run dev
```

## Build

```sh
bun run build
bun run preview
```

## Deploy

`main` への push で `.github/workflows/deploy.yml` が自動的に
GitHub Pages へデプロイする。
