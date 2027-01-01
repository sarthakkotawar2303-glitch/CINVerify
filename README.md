# CINVerify

CINVerify is a React, Tailwind CSS, and Express company lookup app. It validates CINs, searches the data.gov.in MCA Company Master Data resource by CIN or exact company name, explains the six CIN segments, and shows returned registration details. MongoDB is an optional cache.

## Local setup

Requires Node.js 20 or newer. Install packages from the repository root:

```sh
npm --prefix client install
npm --prefix server install
```

Configure `server/.env` using `server/.env.example`. Set `USE_MOCK=false`, your server-only data.gov.in API key, the resource URL, and `DATA_GOV_CIN_FIELD=CIN`. Start the API and client in separate terminals:

```sh
npm run dev:server
npm run dev:client
```

Open `http://localhost:5173`. The landing page loads a TCS sample by default. Sample pills load TCS, Infosys, and a struck-off sample from the server. Name lookup expects an exact registered company name. LLPIN records are not included in this Company Master Data resource.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Express port (default `3001`) |
| `FRONTEND_URL` | Allowed CORS origin (default `http://localhost:5173`) |
| `USE_MOCK` | Set to `true` for the local sample records |
| `MONGODB_URI` | Optional MongoDB cache URI; the app continues if unavailable |
| `DATA_GOV_API_KEY` | Server-only API key; never sent to the client or logged |
| `DATA_GOV_RESOURCE_URL` | data.gov.in resource endpoint |
| `DATA_GOV_CIN_FIELD` | CIN filter field, normally `CIN` |

Field mapping lives in `server/services/datagov.service.js`. The data source does not provide directors, last AGM date, or last balance sheet date in the supplied response; the dossier labels those values as unavailable instead of inventing them.

## API

- `GET /api/cin/:cin` — CIN lookup
- `GET /api/company?name=...` — exact legal company name lookup
- `GET /v1/company/:cin` — versioned CIN endpoint used in the API preview

The API validates CIN format, returns 400 for invalid CINs, 404 when no record matches, 429 after 30 lookups per minute, and 502 when the source fails without a cached record. Upstream logs contain only status, total, and record count.

## Deploy both services on Render

Push the project to GitHub, then create two Render services from the `main` branch.

### 1. Deploy the backend

In Render, choose **New → Web Service**, connect this repository, and configure:

| Setting | Value |
| --- | --- |
| Root Directory | `server` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

Add these backend environment variables in Render. Keep the API key in this service only; use a newly rotated key rather than the key previously shared in chat.

| Variable | Value |
| --- | --- |
| `USE_MOCK` | `false` |
| `DATA_GOV_API_KEY` | Your rotated data.gov.in key |
| `DATA_GOV_RESOURCE_URL` | `https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a` |
| `DATA_GOV_CIN_FIELD` | `CIN` |
| `FRONTEND_URL` | Set this after the frontend is deployed |
| `MONGODB_URI` | Optional; leave blank if you do not want the cache |

Deploy the service and copy its `https://<service-name>.onrender.com` URL. Check that `<backend-url>/api/health` returns `{"status":"ok"}`.

### 2. Deploy the frontend

Choose **New → Static Site**, connect the same repository and `main` branch, then configure:

| Setting | Value |
| --- | --- |
| Root Directory | `client` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Add the frontend environment variable `VITE_API_BASE_URL` with the backend URL from step 1, for example `https://<service-name>.onrender.com` (no trailing slash). Vite embeds this value at build time, so redeploy the static site if you change it.

In the Static Site's **Redirects/Rewrites** settings, add this rule so React Router paths such as `/check` work when refreshed:

| Source | Destination | Action |
| --- | --- | --- |
| `/*` | `/index.html` | Rewrite |

After the frontend deploys, copy its `https://<site-name>.onrender.com` URL. Return to the backend's Environment settings and set `FRONTEND_URL` to that exact URL, then save and redeploy the backend.

### 3. Verify the deployment

Open the frontend URL, run the TCS sample lookup, try a company-name lookup, and refresh `/check`. If using Render's free web-service plan, expect a cold start after 15 minutes without traffic; the next request can take about a minute to wake the backend.

The local Vite server still proxies `/api` and `/v1` to `http://localhost:3001`. Set `CIN_CHECKER_API_URL` only if your local backend runs on a different port.
