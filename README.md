# SocialPred

**Analyze. Discuss. Predict. Win.**

A standalone social crypto intelligence and prediction network on Solana. Devnet and test tokens only. License: MIT.

## Problem

Crypto users bounce between separate apps to follow discussion, research tokens, track Smart Money and make predictions. SocialPred puts these in one place.

## Status

| Area | Status |
| --- | --- |
| App shell, navigation, design system | Built, run locally by you to confirm |
| Social feed, profiles, communities | Not implemented (Phase 2) |
| Token explorer and charts | Not implemented (Phase 3) |
| Nansen intelligence | Not implemented (Phase 4) |
| Prediction engine | Not implemented (Phase 5) |
| Anchor escrow program | Not implemented, not deployed (Phase 6) |
| Embedded wallet, faucet | Not implemented (Phase 7) |

## Stack

Next.js 15, TypeScript, Tailwind CSS 3. Planned: Supabase, Privy (embedded Solana wallet), Anchor, Pyth, Nansen API, a separate market data provider.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Type check with `npm run lint`.

## Environment

See `.env.example`. Placeholders only. Never commit real keys. Server-only keys must never use the `NEXT_PUBLIC_` prefix.

## Structure

`app/` routes, `components/` shared UI, `features/` feature modules, `lib/` helpers, `hooks/`, `services/` external APIs, `types/`, `contracts/` and `program/` Solana code, `supabase/` schema, `tests/`.

## Devnet

Devnet SOL and test tokens have no monetary value and cannot be moved to mainnet. Not audited.
