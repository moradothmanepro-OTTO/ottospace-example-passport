# ottospace-example-passport

Minimal Express + Passport.js example using `passport-openidconnect` against **OttoAuth** (`auth.ottospace.co`).

> Discovery: `https://auth.ottospace.co/.well-known/openid-configuration`

## Quick start

```bash
git clone https://github.com/moradothmanepro-OTTO/ottospace-example-passport.git
cd ottospace-example-passport
npm install

# Register a client at https://id.ottospace.co/dashboard/oidc-clients
# Redirect URI: http://localhost:3000/auth/callback

cp .env.example .env
# Fill OTTOSPACE_CLIENT_ID, OTTOSPACE_CLIENT_SECRET, SESSION_SECRET.

npm start
# Open http://localhost:3000 — click "Sign in".
```

## Files

- [server.js](./server.js) — the whole app, ~60 LOC
- [.env.example](./.env.example) — required env vars

## How it works

`passport-openidconnect` reads the OIDC discovery doc once at boot, then handles authorization-code + PKCE flow against the OttoAuth endpoints. Session is stored in an in-memory `express-session` store for this demo — swap for Redis in production.

## License

MIT
