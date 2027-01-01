const CIN_PATTERN = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;
const LLPIN_PATTERN = /^[A-Z]{3}-?\d{4}$/;

const STATES = {
  AN: 'Andaman and Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam',
  BR: 'Bihar', CH: 'Chandigarh', CT: 'Chhattisgarh', DD: 'Daman and Diu (former)',
  DN: 'Dadra and Nagar Haveli (former)', GA: 'Goa', GJ: 'Gujarat', HP: 'Himachal Pradesh',
  HR: 'Haryana', JH: 'Jharkhand', JK: 'Jammu and Kashmir', KA: 'Karnataka', KL: 'Kerala',
  LD: 'Lakshadweep', MH: 'Maharashtra', ML: 'Meghalaya', MN: 'Manipur', MP: 'Madhya Pradesh',
  MZ: 'Mizoram', NL: 'Nagaland', OD: 'Odisha', OR: 'Odisha (legacy code)', PB: 'Punjab',
  PY: 'Puducherry', RJ: 'Rajasthan', SK: 'Sikkim', TG: 'Telangana (legacy code)',
  TN: 'Tamil Nadu', TR: 'Tripura', TS: 'Telangana', UK: 'Uttarakhand', UT: 'Uttarakhand (legacy code)',
  UP: 'Uttar Pradesh', WB: 'West Bengal',
};

const COMPANY_TYPES = {
  FLC: 'Public limited company (foreign)',
  FTC: 'Private limited company (foreign)',
  GAP: 'General association (public)',
  GAT: 'General association (private)',
  GOI: 'Union Government company',
  NPL: 'Not-for-profit company (Section 8)',
  OPC: 'One Person Company',
  PLC: 'Public limited company',
  PTC: 'Private limited company',
  SGC: 'State Government company',
  ULL: 'Public company with unlimited liability',
  ULT: 'Private company with unlimited liability',
};

function issue(segment, message) {
  return { segment, message };
}

export function decodeIdentifier(value, lineNumber = 1, currentYear = new Date().getFullYear()) {
  const original = String(value ?? '').trim();
  const normalized = original.toUpperCase();
  const preview = normalized.length > 36 ? `${normalized.slice(0, 33)}…` : normalized;

  if (LLPIN_PATTERN.test(normalized)) {
    return {
      lineNumber, input: preview, normalized, kind: 'LLP', valid: true, issues: [],
      details: {
        entityType: 'Limited Liability Partnership (LLP)',
        listing: 'Not encoded in an LLPIN',
        state: 'Not encoded in an LLPIN',
        year: 'Not encoded in an LLPIN',
        companyType: 'LLP',
        industry: 'Not encoded in an LLPIN',
        registrationNumber: 'Not encoded in an LLPIN',
      },
    };
  }

  const resemblesLlp = /^[A-Z]{3}(?:$|-|\d)/.test(normalized);
  if (resemblesLlp) {
    const suffix = normalized.slice(3).replace(/^-/, '');
    const issues = [];
    if (normalized.length === 3) {
      issues.push(issue('LLPIN number', 'Add four digits after the three-letter LLP prefix.'));
    } else if (!/^\d{4}$/.test(suffix)) {
      if (!/^\d+$/.test(suffix)) {
        issues.push(issue('LLPIN number', 'The four characters after the LLP prefix must be digits.'));
      } else {
        issues.push(issue('LLPIN number', `The LLPIN must end in four digits; found ${suffix.length}.`));
      }
    }
    if (normalized.includes('-') && normalized.indexOf('-') !== 3) {
      issues.push(issue('Hyphen', 'If used, the hyphen must come after the first three letters.'));
    }
    if (issues.length === 0) issues.push(issue('LLPIN format', 'Use three letters followed by four digits, with an optional hyphen after the letters.'));
    return { lineNumber, input: preview, normalized, kind: 'LLP', valid: false, issues };
  }

  const issues = [];
  if (normalized.length !== 21) {
    const difference = Math.abs(21 - normalized.length);
    const count = `${difference} character${difference === 1 ? '' : 's'}`;
    const direction = normalized.length < 21 ? `missing ${count}` : `${count} over`;
    issues.push(issue('Length', `A CIN must contain 21 characters; this line has ${normalized.length} (${direction}).`));
  }

  const cinLike = /^[LU]/.test(normalized) || normalized.length === 21;
  if (!cinLike) {
    issues.push(issue('Format', 'Expected a 21-character CIN or an LLPIN in the format AAA-1234.'));
    return { lineNumber, input: preview, normalized, kind: 'Unknown', valid: false, issues };
  }

  if (normalized[0] && !/[LU]/.test(normalized[0])) {
    issues.push(issue('Listing marker', `Character 1 must be L or U; found “${normalized[0]}”.`));
  }
  if (normalized.length >= 6 && !/^\d{5}$/.test(normalized.slice(1, 6))) {
    issues.push(issue('Industry code', 'Characters 2–6 must be five digits.'));
  }
  if (normalized.length >= 8) {
    const stateCode = normalized.slice(6, 8);
    if (!/^[A-Z]{2}$/.test(stateCode)) {
      issues.push(issue('State code', 'Characters 7–8 must be two letters.'));
    } else if (!STATES[stateCode]) {
      issues.push(issue('State code', `“${stateCode}” is not a recognized Indian state or union territory code.`));
    }
  }
  if (normalized.length >= 12 && !/^\d{4}$/.test(normalized.slice(8, 12))) {
    issues.push(issue('Incorporation year', 'Characters 9–12 must be four digits.'));
  } else if (normalized.length >= 12) {
    const year = Number(normalized.slice(8, 12));
    if (year > currentYear) issues.push(issue('Incorporation year', `${year} is in the future.`));
  }
  if (normalized.length >= 15) {
    const typeCode = normalized.slice(12, 15);
    if (!/^[A-Z]{3}$/.test(typeCode)) {
      issues.push(issue('Company type', 'Characters 13–15 must be three letters.'));
    } else if (!COMPANY_TYPES[typeCode]) {
      issues.push(issue('Company type', `“${typeCode}” is not a recognized company type code.`));
    }
  }
  if (normalized.length >= 21 && !/^\d{6}$/.test(normalized.slice(15, 21))) {
    issues.push(issue('Registration number', 'Characters 16–21 must be six digits.'));
  }

  if (issues.length) return { lineNumber, input: preview, normalized, kind: 'Company', valid: false, issues };

  const [, listingCode, industryCode, stateCode, year, typeCode, registrationNumber] = CIN_PATTERN.exec(normalized);
  return {
    lineNumber, input: preview, normalized, kind: 'Company', valid: true, issues: [],
    details: {
      entityType: 'Company',
      listing: listingCode === 'L' ? 'Listed marker (L)' : 'Unlisted marker (U)',
      state: STATES[stateCode],
      year,
      companyType: COMPANY_TYPES[typeCode],
      industry: industryCode,
      registrationNumber,
    },
  };
}

export function decodeList(text, { maxEntries = 250, maxInputLength = 20000 } = {}) {
  const input = String(text ?? '');
  if (input.length > maxInputLength) {
    return {
      results: [],
      notice: `This list is ${input.length.toLocaleString()} characters. The limit is ${maxInputLength.toLocaleString()}; shorten it and try again.`,
      tooLong: true,
    };
  }
  const lines = input.split(/\r?\n/).map((value, index) => ({ value, lineNumber: index + 1 })).filter(({ value }) => value.trim());
  const results = lines.slice(0, maxEntries).map(({ value, lineNumber }) => decodeIdentifier(value, lineNumber));
  const notice = lines.length > maxEntries
    ? `Analyzed the first ${maxEntries} non-empty lines. This list has ${lines.length}; remove the extra lines to analyze them.`
    : '';
  return { results, notice, tooLong: false };
}

