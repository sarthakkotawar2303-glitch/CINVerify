import Company from '../models/Company.js';
import { fetchCompanyByNameFromDataGov, fetchCompanyFromDataGov } from './datagov.service.js';
import { validateCin } from '../utils/validateCin.js';

const CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const mockCompanies = {
  L22210MH1995PLC084781: {
    name: 'TATA CONSULTANCY SERVICES LIMITED', status: 'Active', incorporationDate: '1995-01-19',
    roc: 'ROC Mumbai', state: 'maharashtra', address: '9TH FLOOR, NIRMAL BUILDING, NARIMAN POINT, MUMBAI, Maharashtra, 400021-India',
    authorizedCapital: '5650750000.00', paidUpCapital: '3618087518.00',
  },
  L85110KA1981PLC013115: {
    name: 'INFOSYS LIMITED', status: 'Active', incorporationDate: '1981-07-02',
    roc: 'ROC Bangalore', state: 'karnataka', address: 'ELECTRONICS CITY, HOSUR ROAD, BANGALORE, KARNATAKA, 560100-India',
    authorizedCapital: '24000000000.00', paidUpCapital: '20287894150.00',
  },
  U28100GJ2007PTC052168: {
    name: 'ZADE BLUE SAPPHIRE INFRASTRUCTURE & DEFENCE PRIVATE LIMITED', status: 'Strike Off',
    incorporationDate: '', roc: 'ROC Ahmedabad', state: 'gujarat', address: '', authorizedCapital: '', paidUpCapital: '',
  },
  U27900GJ2025PTC166696: {
    name: 'EMSGLOB TECHNOLOGIES PRIVATE LIMITED', status: 'Active', incorporationDate: '2025-08-26',
    roc: 'ROC Ahmedabad', state: 'gujarat',
    address: 'SHOP-G1 SHIVAM AVENUE, JUNA BAZAR DHAVAT ROAD, Karjan, Vadodara, Gujarat, 391240-India',
    authorizedCapital: '500000.00', paidUpCapital: '500000.00',
  },
  L17110MH1973PLC019786: {
    name: 'Example Textiles Limited', status: 'Active', incorporationDate: '1973-12-15',
    roc: 'RoC Mumbai', state: 'Maharashtra', address: 'Example business district, Mumbai, Maharashtra',
    authorizedCapital: '₹50,00,00,000', paidUpCapital: '₹12,50,00,000',
  },
};

export async function lookupCompany({ cin, breakdown }) {
  let cached = null;
  if (Company.db?.readyState === 1) {
    try { cached = await Company.findOne({ cin }).lean(); } catch { /* Cache is optional. */ }
  }

  if (cached && Date.now() - new Date(cached.fetchedAt).getTime() < CACHE_MAX_AGE_MS) {
    return { status: 200, body: { cin, breakdown, company: cached.company, source: 'cache', fetchedAt: cached.fetchedAt, stale: false } };
  }

  try {
    let company;
    let source;
    if (process.env.USE_MOCK === 'true') {
      company = mockCompanies[cin];
      source = 'mock';
      if (!company) return { status: 404, body: { cin, breakdown, message: 'Company not found.', source, fetchedAt: null, stale: false } };
    } else {
      const record = await fetchCompanyFromDataGov(cin);
      if (!record) return { status:  404, body: { cin, breakdown, message: 'Company not found.', source: 'data.gov.in', fetchedAt: null, stale: false } };
      company = record.company;
      source = 'data.gov.in';
    }

    const fetchedAt = new Date();
    if (Company.db?.readyState === 1) {
      try { await Company.findOneAndUpdate({ cin }, { cin, breakdown, company, source, fetchedAt }, { upsert: true, new: true, setDefaultsOnInsert: true }); } catch { /* Lookup still succeeds without cache writes. */ }
    }
    return { status: 200, body: { cin, breakdown, company, source, fetchedAt, stale: false } };
  } catch {
    if (cached) return { status: 200, body: { cin, breakdown, company: cached.company, source: cached.source, fetchedAt: cached.fetchedAt, stale: true } };
    return { status: 502, body: { cin, breakdown, message: 'Company data source is unavailable.', source: 'data.gov.in', fetchedAt: null, stale: false } };
  }
}

export async function lookupCompanyByName(name) {
  const escapedName = name.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let cached = null;
  if (Company.db?.readyState === 1) {
    try { cached = await Company.findOne({ 'company.name': new RegExp(`^${escapedName}$`, 'i') }).lean(); } catch { /* Name lookup still works without cache reads. */ }
  }
  if (cached && Date.now() - new Date(cached.fetchedAt).getTime() < CACHE_MAX_AGE_MS) {
    return { status: 200, body: { cin: cached.cin, breakdown: cached.breakdown, company: cached.company, source: 'cache', fetchedAt: cached.fetchedAt, stale: false } };
  }

  try {
    let record;
    let source;
    if (process.env.USE_MOCK === 'true') {
      const normalizedName = name.trim().toLocaleUpperCase('en-IN');
      const match = Object.entries(mockCompanies).find(([, company]) => company.name.toLocaleUpperCase('en-IN') === normalizedName);
      if (!match) return { status: 404, body: { message: 'No exact company name match was found.' } };
      record = { cin: match[0], company: match[1] };
      source = 'mock';
    } else {
      record = await fetchCompanyByNameFromDataGov(name);
      source = 'data.gov.in';
      if (!record) return { status: 404, body: { message: 'No exact company name match was found.' } };
    }

    const validation = validateCin(record.cin);
    const fetchedAt = new Date();
    if (Company.db?.readyState === 1) {
      try { await Company.findOneAndUpdate({ cin: record.cin }, { cin: record.cin, breakdown: validation.breakdown, company: record.company, source, fetchedAt }, { upsert: true, new: true, setDefaultsOnInsert: true }); } catch { /* Name search still succeeds without cache writes. */ }
    }
    return { status: 200, body: { cin: record.cin, breakdown: validation.breakdown, company: record.company, source, fetchedAt, stale: false } };
  } catch {
    if (cached) return { status: 200, body: { cin: cached.cin, breakdown: cached.breakdown, company: cached.company, source: cached.source, fetchedAt: cached.fetchedAt, stale: true } };
    return { status: 502, body: { message: 'Company data source is unavailable.' } };
  }
}
