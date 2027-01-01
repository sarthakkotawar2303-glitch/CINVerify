# CINVerify

CINVerify checks a pasted list of Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs). Put one identifier on each line to get a format result and a readable breakdown for every entry. The checker runs in the browser and does not send the pasted list to a server.

**Live app:** [cinverify-client.onrender.com](https://cinverify-client.onrender.com)  
**Repository:** [github.com/sarthakkotawar2303-glitch/CINVerify](https://github.com/sarthakkotawar2303-glitch/CINVerify)

## What it checks

- CINs use the 21-character structure: listing marker, five-digit industry code, two-letter state code, four-digit incorporation year, three-letter company type and six-digit ROC registration number.
- LLPINs use three letters followed by four digits; the hyphen is optional.
- Blank lines are ignored. Each non-empty line is checked separately, so an invalid entry does not stop the rest of the list.
- CIN state and common company type codes are translated to readable labels. LLPINs do not encode a listing marker, state or incorporation year, so those values are shown as not encoded.
- The list is limited to 20,000 characters and 250 non-empty lines to keep large pastes responsive.

A valid format is not proof that an identifier was issued or that a company/LLP exists. This app does not look up live MCA records and cannot confirm current registration, company status or stock-exchange listing. The leading CIN marker is decoded as the marker in the identifier, not a live market-status check.

## Format references

- [MCA Company Master Data metadata](https://www.mcacdm.nic.in/docs/metadata.pdf) describes the six CIN components and their positions.
- [MCA Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html) is the official MCA LLPIN lookup page.
- [CIN structure reference from eBalbharati](https://ebooks.ebalbharati.in/pdfs/1103020417.pdf) provides a public educational example of the CIN parts and common company-type codes.

## Local development

Requires Node.js 20 or newer. From the repository root:

```sh
npm --prefix client ci
npm run dev:client
```

Open `http://localhost:5173`. The batch decoder works without a backend, API key or database.

To create a production build:

```sh
npm --prefix client run build
```

The build output is `client/dist`.

## Deploy on Render

The live app is a Render Static Site. Configure it from the `main` branch:

| Setting | Value |
| --- | --- |
| Root Directory | `client` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Add a rewrite from `/*` to `/index.html` so the `/check` route works after a refresh. The app has no frontend environment variables.

## Project structure

```text
client/
  src/
    components/BatchDecoder.jsx
    pages/Landing.jsx
    pages/Checker.jsx
    utils/decodeIdentifiers.js
    App.jsx
    styles/index.css
```

The repository also contains the earlier Express/data.gov.in lookup service. The batch decoder does not call or require that service.

## Take-home submission checklist

- Share the live link and public repository above.
- Export the complete AI conversations yourself as unedited Markdown into `ai-chats/`. Do not use an AI-generated summary in place of an export; check each exported file includes your prompts in full.
- Record and submit the requested short project walkthrough video separately. The video and chat exports are required submission items and are not included in this repository yet.
