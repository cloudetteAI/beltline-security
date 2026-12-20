# Beltline Security

Plain-English cybersecurity and AI training for Atlanta families, elders, small businesses, and neighborhood groups.

## Local development

```bash
npm ci && npm run dev
```

The local site runs at `http://localhost:5173/`.

## Production build

```bash
npm ci && npm run build
```

GitHub Pages builds use `base: '/beltline-security/'`. Local builds stay at `/`.

## GitHub Pages

Pushes to `main` (and manual `workflow_dispatch` runs) deploy `dist/` through `.github/workflows/deploy.yml`.

Offering pages use hash routes such as `#/offerings/smb-training`, so GitHub Pages subpath hosting never 404s on refresh.

Skyline photo: Jami430, CC BY-SA 4.0.

Live site: [https://cloudetteai.github.io/beltline-security/](https://cloudetteai.github.io/beltline-security/)

In the repository settings, set **Pages → Source** to **GitHub Actions** if it is not already.
