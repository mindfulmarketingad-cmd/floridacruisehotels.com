# Florida Cruise Hotels

Static hotel guides for Florida cruise ports, built with Next.js App Router and deployed on Vercel.

```bash
npm install
npm run dev
npm run build
```

Brand files (replace in place if the artwork changes):

- Header and footer logo: `public/brand/logo.png`
- Default Open Graph image: `public/brand/og.png` (1200×630)
- Icons: `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/icons/apple-touch-icon.png`
- Favicon: `src/app/favicon.ico`

Viator products refresh from `VIATOR_API_KEY` (same secret name as thingstodoorlando.com). Set it as a GitHub Actions secret and, if you want a fresh fetch on each Vercel build, as a Vercel environment variable. Without the key, `npm run build` keeps `data/viator-products.json` and pages fall back to curated Viator links when that file has no products.

```bash
VIATOR_API_KEY=... npm run fetch:viator
```

Affiliate ids live in `src/lib/config.ts`:

- Stay22 `aid`: `mindfulmarketingagen`
- Viator `pid`: `P00320180`, `mcid`: `42383`, `medium=link`
- AdSense client `ca-pub-9332749804326149` and `public/ads.txt`

Canonical host: `https://floridacruisehotels.com`.
