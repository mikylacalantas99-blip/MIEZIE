# JAZMINE Fashion Store — Starter Project

## Current status
This repository is a runnable **frontend prototype with a localStorage demo cart** and a Vercel project scaffold. It is **not yet a production-ready store**: real product persistence, customer authentication, admin authorization, order storage, PayMongo payment creation/webhook verification, AI provider integration, and Apps Script authentication still require configuration and implementation.

## Run locally
Use a local static server (for example VS Code Live Server) from the project root. Opening files directly with `file://` may prevent fetch/API behavior.

## Demo behavior
- Product catalogue, category filtering, search and sorting use `DEMO_PRODUCTS` in `js/main.js`.
- Cart persists in browser localStorage.
- Newsletter is stored locally on the current device only.
- Checkout intentionally does not accept payments or create real orders.

## Deploy frontend/API scaffold to Vercel
1. Create a GitHub repository and upload this folder.
2. Import the repository into Vercel.
3. Add environment variables only after implementing the matching server-side integrations.
4. Deploy. Do not accept real orders until checkout and webhook handlers are complete.

## Required environment variables (names are examples)
- `PAYMONGO_SECRET_KEY` — server only
- `PAYMONGO_WEBHOOK_SECRET` — server only
- `APPS_SCRIPT_URL` — server only
- `APPS_SCRIPT_SHARED_SECRET` — server only; use request signing/rotation
- `AI_API_KEY` — server only
- `ADMIN_SESSION_SECRET` — server only

Never commit `.env` files or secrets. Add authentication, CSRF protections where relevant, rate limiting, input validation, idempotency, and audit logging before production.

## Google Drive / Apps Script
Create a private Drive folder. Store JSON files there and configure the folder ID in Apps Script Properties. Do not make the folder public. Use `LockService` for serialized script writes, validate every action and authenticate Vercel-to-Apps-Script calls. Script locks alone do not make multi-file updates transactional.

## PayMongo
Use PayMongo test credentials first. Implement server-side price/stock lookup and total calculation. Create a Checkout Session from the backend. Verify webhook signatures using the raw request body and the current PayMongo documentation; process event IDs idempotently. Mark orders paid only after verified provider confirmation. Do not store card details.

## Before launch
- Replace `example.com`, placeholder contact details, policy text, and demo product images.
- Implement real API handlers and admin/customer authentication.
- Add server-side inventory reservation/atomicity or move to a transactional database.
- Test success, failure, replayed webhook, out-of-stock, malformed input, unauthorized access, and concurrent checkout cases.
- Configure real shipping rates, returns, taxes and privacy disclosures.
