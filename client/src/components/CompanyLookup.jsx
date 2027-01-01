import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Building2, Search } from 'lucide-react';
import CompanyDossier from './CompanyDossier.jsx';
import { getCompanyByCin, getCompanyByName } from '../api/cinApi.js';
import { validateCin } from '../utils/validateCin.js';

export const COMPANY_SAMPLES = [
  { label: 'TCS', cin: 'L22210MH1995PLC084781', status: 'Active' },
  { label: 'Infosys', cin: 'L85110KA1981PLC013115', status: 'Active' },
  { label: 'Strike-off', cin: 'U28100GJ2007PTC052168', status: 'Strike Off' },
];

function isLlpIdentifier(value) {
  return /^[A-Z]{3}-?\d{4}$/i.test(value.trim());
}

function isCinEntry(value) {
  return /^[LU](?:\d|$)/i.test(value.trim());
}

export default function CompanyLookup({ compact = false }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [phase, setPhase] = useState('loading');
  const [message, setMessage] = useState('');
  const didInitialLookup = useRef(false);
  const activeLookup = useRef(0);

  const lookup = useCallback(async (value) => {
    const input = value.trim();
    const lookupId = ++activeLookup.current;
    if (!input) {
      setResult(null);
      setMessage('Enter a CIN or exact registered company name to begin.');
      setPhase('error');
      return;
    }
    if (isLlpIdentifier(input)) {
      setResult(null);
      setMessage('This MCA Company Master Data resource covers company CINs. LLPIN records are not available in this source.');
      setPhase('error');
      return;
    }

    const cinCheck = validateCin(input);
    if (isCinEntry(input) && !cinCheck.valid) {
      setResult(null);
      setMessage('Enter a complete 21-character CIN, or search using an exact company name.');
      setPhase('error');
      return;
    }

    setPhase('loading');
    setMessage('');
    try {
      const data = cinCheck.valid ? await getCompanyByCin(cinCheck.cin) : await getCompanyByName(input);
      if (lookupId !== activeLookup.current) return;
      if (data.statusCode === 404 || !data.company) {
        setResult(null);
        setPhase('not-found');
        setMessage(cinCheck.valid ? 'No company record was found for that CIN.' : 'No exact company name match was found. Try the legal name as it appears in the registry.');
        return;
      }
      setResult(data);
      setPhase(data.stale ? 'stale' : 'success');
    } catch (error) {
      if (lookupId !== activeLookup.current) return;
      setResult(null);
      setPhase('error');
      setMessage(error.status === 429 ? 'Too many requests. Please wait a moment and try again.' : error.status === 502 ? 'The company data source is unavailable right now.' : 'Could not reach the lookup service. Please try again.');
    }
  }, []);

  useEffect(() => {
    if (didInitialLookup.current) return;
    didInitialLookup.current = true;
    const initial = COMPANY_SAMPLES[0].cin;
    lookup(initial);
  }, [lookup]);

  function submit(event) {
    event.preventDefault();
    lookup(query);
  }

  function updateQuery(event) {
    const raw = event.target.value;
    setQuery(isCinEntry(raw) ? raw.toUpperCase() : raw);
  }

  const showCounter = isCinEntry(query);
  return <section id="company-search" className={compact ? 'w-full' : 'mx-auto w-full max-w-5xl'} aria-label="Company lookup">
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_42px_-34px_rgba(45,65,56,.32)] sm:p-5">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor="company-query" className="text-xs font-bold tracking-wide text-slate-700">Company CIN or registered name</label>
        {showCounter && <span className="rounded-md bg-slate-50 px-2 py-1 font-mono text-[10px] font-semibold text-slate-500">{query.length} / 21 characters</span>}
      </div>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex min-w-0 flex-1 items-center">
          <Search size={18} className="pointer-events-none absolute left-4 text-slate-400" aria-hidden="true" />
          <input id="company-query" value={query} onChange={updateQuery} maxLength={120} placeholder="CIN or company name" autoComplete="off" spellCheck="false" className={`h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:font-sans placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 ${showCounter ? 'font-mono tracking-wide' : 'font-sans'}`} />
        </div>
        <button type="submit" aria-busy={phase === 'loading' && Boolean(query.trim())} className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-w-44"><Building2 size={17} aria-hidden="true" />{phase === 'loading' && query.trim() ? 'Checking…' : 'Verify company'}<ArrowRight size={16} aria-hidden="true" /></button>
      </div>
      <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-5 text-slate-500">{showCounter ? 'A CIN has 21 letters and numbers.' : <>Enter a 21-character CIN or exact registered name. <span className="whitespace-nowrap">Example: L22210MH1995PLC084781.</span></>}</p>
        <div className="flex flex-wrap items-center gap-1.5"><span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">Try a sample</span>{COMPANY_SAMPLES.map((sample) => <button key={sample.cin} type="button" onClick={() => { setQuery(sample.cin); lookup(sample.cin); }} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600">{sample.label}</button>)}</div>
      </div>
    </form>

    <div className="mt-5" aria-busy={phase === 'loading'}>
      <p className="sr-only" aria-live="polite">{phase === 'loading' ? 'Looking up company record.' : phase === 'success' ? 'Company record loaded.' : phase === 'not-found' || phase === 'error' ? message : ''}</p>
      {phase === 'loading' && <div className="rounded-2xl border border-slate-200 bg-white p-7"><div className="h-5 w-52 animate-pulse rounded bg-slate-100" /><div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <div key={index} className="h-14 animate-pulse rounded-lg bg-slate-50" />)}</div></div>}
      {(phase === 'error' || phase === 'not-found') && <div role={phase === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${phase === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>{message}</div>}
      {result && <CompanyDossier result={result} />}
    </div>
  </section>;
}
