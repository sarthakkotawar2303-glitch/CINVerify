# CINVerify | Company Identification Number Verification Platform

<p align="center">
  <a href="https://cinverify-client.onrender.com">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Website-00C9A7?style=for-the-badge" alt="Live Demo"/>
  </a>
  <a href="https://cinverify-server.onrender.com">
    <img src="https://img.shields.io/badge/Backend-API%20Server-4285F4?style=for-the-badge" alt="Backend API"/>
  </a>
</p>

<p align="center">
  A web-based company verification platform that validates Corporate Identification Numbers (CINs) and retrieves official company registration details.
</p>

## Live Deployment

| Service | URL |
|---|---|
| Frontend | https://cinverify-client.onrender.com |
| Backend API | https://cinverify-server.onrender.com |
| API Health | https://cinverify-server.onrender.com/api/health |

## About the Project

CINVerify is a company lookup application built using React, Tailwind CSS, and Express.js.

It validates CINs, searches the data.gov.in MCA Company Master Data resource using CIN or exact company name, explains the six CIN segments, and displays available company registration details.

MongoDB is supported as an optional caching layer.

## Key Features

- CIN format validation.
- Company lookup using CIN.
- Exact registered company name search.
- Official MCA Company Master Data integration through data.gov.in.
- Six-segment CIN explanation.
- Company registration details and status.
- Sample lookups for TCS, Infosys, and a struck-off company.
- Optional MongoDB caching.
- API rate limiting and error handling.
- Versioned API endpoint.

## Tech Stack

**Frontend**
- React
- Tailwind CSS
- Vite
- JavaScript

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB (Optional Cache)

**Data Source**
- data.gov.in – MCA Company Master Data

**Deployment**
- Render

## Application Workflow

1. User enters a CIN or registered company name.
2. Frontend sends a request to the Express backend.
3. Backend validates the CIN or processes the company-name search.
4. The backend retrieves company information from the data.gov.in resource.
5. Available registration details are returned to the frontend.
6. CIN segments and company information are displayed.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cin/:cin` | CIN lookup |
| GET | `/api/company?name=...` | Exact company name lookup |
| GET | `/v1/company/:cin` | Versioned CIN lookup |
| GET | `/api/health` | Backend health check |

### API Error Handling

- `400` – Invalid CIN format.
- `404` – No matching company record.
- `429` – Rate limit exceeded.
- `502` – Upstream data source failure without cached data.

Rate limit: 30 lookups per minute.

## Local Setup

**Prerequisites**
- Node.js 20 or newer.
- npm.
- MongoDB (optional).

**1. Clone the repository**

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd CINVerify
```

**2. Install dependencies**

```bash
npm --prefix client install
npm --prefix server install
```

**3. Configure environment variables**

Create `server/.env` using `server/.env.example`.

Configure the data.gov.in API key, resource URL, and other required settings.

```env
PORT=3001
FRONTEND_URL=http://localhost:5173
USE_MOCK=false
MONGODB_URI=
DATA_GOV_API_KEY=your_api_key
DATA_GOV_RESOURCE_URL=https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a
DATA_GOV_CIN_FIELD=CIN
```

Keep the API key on the backend only. Never expose it in frontend environment variables or commit it to GitHub.

**4. Start the application**

Run the backend:

```bash
npm run dev:server
```

Run the frontend in another terminal:

```bash
npm run dev:client
```

Open:

```text
http://localhost:5173
```

The landing page loads a TCS sample by default. Sample pills also support Infosys and a struck-off company sample.

Company-name lookup expects an exact registered company name. LLPIN records are not included in the supplied Company Master Data resource.

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Express server port (default: 3001) |
| `FRONTEND_URL` | Allowed frontend CORS origin |
| `USE_MOCK` | Enables local sample records |
| `MONGODB_URI` | Optional MongoDB cache connection |
| `DATA_GOV_API_KEY` | Server-side data.gov.in API key |
| `DATA_GOV_RESOURCE_URL` | Official data resource endpoint |
| `DATA_GOV_CIN_FIELD` | CIN filter field (normally CIN) |

Field mapping is maintained in `server/services/datagov.service.js`.

The supplied data source does not provide directors, last AGM date, or last balance sheet date. These fields are displayed as unavailable rather than using fabricated information.

## Deployment on Render

The application is deployed using two separate Render services.

**Frontend:** Render Static Site  
**Backend:** Render Web Service

### Backend Configuration

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check | `/api/health` |

### Frontend Configuration

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Configure the frontend environment variable:

```env
VITE_API_BASE_URL=https://cinverify-server.onrender.com
```

Configure the backend CORS environment variable:

```env
FRONTEND_URL=https://cinverify-client.onrender.com
```

For React Router refresh support, configure this Render rewrite:

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

After changing frontend environment variables, rebuild and redeploy the frontend.

## Important Notes

- The data.gov.in API key must remain server-side.
- MongoDB caching is optional.
- The application uses official MCA Company Master Data provided through data.gov.in.
- Render free services may experience cold starts after periods of inactivity.
- The first request after inactivity may take approximately a minute.

## Future Improvements

- Advanced company search and filtering.
- Company comparison.
- Downloadable company verification reports.
- Improved historical company information.
- Additional company data integrations.

---

<p align="center">
  <b>CINVerify</b><br/>
  Making Company Identification and Verification Simpler.
</p>
