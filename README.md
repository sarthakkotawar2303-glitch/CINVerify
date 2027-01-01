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

## Deployment

Deploy `server` to Render with `npm start`; configure its environment variables there. Deploy `client` to Vercel and replace `YOUR-RENDER-SERVICE` in `client/vercel.json` with the Render hostname. Rewrites forward `/api` and `/v1/company/:cin` to Express, then serve the React entry page for client routes. Set `FRONTEND_URL` to the Vercel origin and keep the data.gov.in API key only in Render's server environment.
