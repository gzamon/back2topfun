# Back2Top.fun

Motion effects playground built with Next.js (App Router), TailwindCSS, Framer Motion and next-intl, with i18n (en), three-pane layout, and copyable code snippets.

## Scripts

- npm run dev
- npm run build
- npm start
- npm run lint

## Development

1. Install deps
   npm install

2. Run
   npm run dev
   Open http://localhost:3000

3. Internationalization
- Default redirect to /en
- Language routes: /en
- Messages under /messages

4. Tech
- Next.js App Router
- TailwindCSS
- Framer Motion
- next-intl
- shadcn (Zinc base)

## Deploy to Vercel

- Import the repo in Vercel
- Framework preset: Next.js
- No extra env needed
- Build command: npm run build
- Output: .vercel/output (managed by Next.js)

## Structure

- middleware.ts: i18n routing
- app/[locale]/layout.tsx: provider and theme
- app/[locale]/page.tsx: three-pane UI
- components: LangSwitcher / EffectSelector / EffectPreview / EffectControls / CopyButton
- lib/effects.ts: effect ids, default params, code snippet builder
- messages: en.json, zh.json