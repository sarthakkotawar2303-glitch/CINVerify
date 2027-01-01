function buildUrl(filterField, filterValue, limit = 1) {
  const { DATA_GOV_API_KEY, DATA_GOV_RESOURCE_URL, DATA_GOV_CIN_FIELD } = process.env;
  if (!DATA_GOV_API_KEY || !DATA_GOV_RESOURCE_URL || (filterField === 'CIN' && !DATA_GOV_CIN_FIELD)) {
    throw new Error('Data.gov.in settings are incomplete.');
  }
  const url = new URL(DATA_GOV_RESOURCE_URL);
  url.searchParams.set('api-key', DATA_GOV_API_KEY);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', String(limit));
  url.searchParams.set(`filters[${filterField === 'CIN' ? DATA_GOV_CIN_FIELD : filterField}]`, filterValue);
  return url;
}

function mapCompanyRecord(record) {
  return {
    name: record.CompanyName || '',
    status: record.CompanyStatus || '',
    incorporationDate: record.CompanyRegistrationdate_date || '',
    roc: record.CompanyROCcode || '',
    state: record.CompanyStateCode || '',
    address: record.Registered_Office_Address || '',
    authorizedCapital: record.AuthorizedCapital || '',
    paidUpCapital: record.PaidupCapital || '',
    category: record.CompanyCategory || '',
    subCategory: record.CompanySubCategory || '',
    companyClass: record.CompanyClass || '',
    listingStatus: record.Listingstatus || '',
    industryClassification: record.CompanyIndustrialClassification || '',
    nicCode: record.nic_code || '',
  };
}

async function fetchRecords(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(12000) });
  let payload;
  try { payload = await response.json(); } catch { payload = {}; }
  const records = Array.isArray(payload.records) ? payload.records : [];
  console.info(`data.gov.in lookup status=${response.status} total=${payload.total ?? 'unavailable'} records=${records.length}`);
  if (!response.ok) throw new Error(`Data.gov.in returned ${response.status}.`);
  return records;
}

export async function fetchCompanyFromDataGov(cin) {
  const records = await fetchRecords(buildUrl('CIN', cin));
  const record = records.find((item) => String(item.CIN ?? '').trim().toUpperCase() === cin);
  if (!record) return null;
  return { cin: record.CIN, company: mapCompanyRecord(record) };
}

export async function fetchCompanyByNameFromDataGov(name) {
  const records = await fetchRecords(buildUrl('CompanyName', name, 10));
  const normalizedName = name.trim().toLocaleUpperCase('en-IN');
  const record = records.find((item) => String(item.CompanyName ?? '').trim().toLocaleUpperCase('en-IN') === normalizedName);
  if (!record) return null;
  return { cin: record.CIN, company: mapCompanyRecord(record) };
}
