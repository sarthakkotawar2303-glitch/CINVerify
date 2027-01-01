const CIN_PATTERN = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;

export const CIN_PARTS = [
  { key: 'listingStatus', label: 'Listing status' },
  { key: 'industryCode', label: 'Industry code' },
  { key: 'stateCode', label: 'State code' },
  { key: 'incorporationYear', label: 'Incorporation year' },
  { key: 'companyType', label: 'Company type' },
  { key: 'registrationNumber', label: 'Registration number' },
];

export function normalizeCin(value) {
  return String(value ?? '').trim().toUpperCase();
}

export function validateCin(value) {
  const cin = normalizeCin(value);
  const match = CIN_PATTERN.exec(cin);
  if (!match) return { valid: false, cin, breakdown: null };
  const [, listingStatus, industryCode, stateCode, incorporationYear, companyType, registrationNumber] = match;
  return { valid: true, cin, breakdown: { listingStatus, industryCode, stateCode, incorporationYear, companyType, registrationNumber } };
}

export default validateCin;
