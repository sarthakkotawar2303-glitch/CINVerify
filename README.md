# CIN Checker

CIN Checker lets you paste a list of Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs), one per line. It checks each format separately and explains the information encoded in valid CINs.

**Live app:** [cinverify-client.onrender.com](https://cinverify-client.onrender.com)  
**GitHub repository:** [CINVerify](https://github.com/sarthakkotawar2303-glitch/CINVerify)

## Features

- A focused landing page with a clear link to the checker at `/check`.
- Batch input for CINs and LLPINs, with up to 250 non-empty lines and 20,000 characters per list.
- A result for each line, with a specific correction message for malformed identifiers.
- CIN breakdowns for listing marker, industry code, state, incorporation year, company type and ROC registration number.
- LLPIN recognition. Fields that are not encoded in an LLPIN are marked as unavailable rather than guessed.
- Responsive layout, visible focus states, keyboard-accessible controls and reduced-motion support.
- Browser-only processing: the pasted list is not sent to a server.

The checker validates identifier structure. It does not query MCA records or confirm that an identifier was issued, that a company is active, or that its current market-listing status matches the CIN marker.

## CIN format

A CIN is composed of six segments:

| Segment | Characters | Meaning |
|---|---:|---|
| Listing marker | 1 | `L` listed marker or `U` unlisted marker |
| Industry code | 2–6 | Five-digit NIC code |
| State code | 7–8 | Two-letter state or union territory code |
| Incorporation year | 9–12 | Four-digit year |
| Company type | 13–15 | Three-letter company type code |
| ROC number | 16–21 | Six-digit registration number |

Example: `L17110MH1973PLC019786`.

An LLPIN has three letters followed by four digits. The hyphen after the letters is optional, for example `AAA-1234`.

## Local development

Requires Node.js 20 or newer. From the repository root:

```sh
npm --prefix client ci
npm run dev:client
```

Open `http://localhost:5173`.

To create the production build:

```sh
npm --prefix client run build
```

The build output is `client/dist`.

## Render deployment

Deploy the client as a Render Static Site from the `main` branch:

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Add a rewrite from `/*` to `/index.html` so `/check` works when opened directly or refreshed. The checker requires no API URL, API key, or database configuration.

The repository also contains the earlier Express and data.gov.in service under `server/`. The current batch checker does not call that service.

## Project structure

```text
client/
  public/favicon.svg
  src/
    components/BatchDecoder.jsx
    components/HeroIllustration.jsx
    components/Header.jsx
    components/Footer.jsx
    pages/Landing.jsx
    pages/Checker.jsx
    utils/decodeIdentifiers.js
    styles/index.css
    App.jsx
    main.jsx
```

## Take-home submission checklist

- Share the live link and public GitHub repository above.
- Export the actual AI conversations unedited as Markdown files into `ai-chats/`, and provide the share links. Check each export contains your prompts in full.
- Record and submit the requested project walkthrough video separately.

Do not commit API keys or other secrets. An API key was previously shared in a chat; rotate it if it is still active, and avoid publishing an unredacted transcript containing active credentials.
