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

The homepage backdrop is original illustrated poster art of the Atlanta Marriott Marquis at dusk, with a ribbed atrium motif in lower sections and offering pages.

Live site: [https://cloudetteai.github.io/beltline-security/](https://cloudetteai.github.io/beltline-security/)

In the repository settings, set **Pages → Source** to **GitHub Actions** if it is not already.
