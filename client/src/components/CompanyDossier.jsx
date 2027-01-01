import { useState } from 'react';
import { Check, ChevronDown, Copy, FileDown, FileJson, MapPin } from 'lucide-react';

function display(value) {
  return value === undefined || value === null || value === '' ? 'Not available in this source' : value;
}

function money(value) {
  if (!value) return '';
  const amount = Number(value);
  return Number.isFinite(amount)
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
    : `₹${value}`;
}

function statusStyles(status) {
  const value = String(status ?? '').toLowerCase();
  if (value.includes('strike') || value.includes('dissolv') || value.includes('inactive') || value.includes('liquidat')) return 'bg-red-50 text-red-700 ring-red-200';
  if (value.includes('process') || value.includes('pending')) return 'bg-amber-50 text-amber-700 ring-amber-200';
  if (value === 'active') return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
  return 'bg-slate-100 text-slate-700 ring-slate-200';
}

function CopyButton({ value, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value || '');
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopyFailed(true);
      window.setTimeout(() => setCopyFailed(false), 2000);
    }
  }
  return <button type="button" onClick={copy} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" aria-label={`${label} to clipboard`}>
    {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}{copied ? 'Copied' : copyFailed ? 'Copy unavailable' : label}
  </button>;
}

function exportReport() {
  const cleanUp = () => document.body.classList.remove('print-report');
  document.body.classList.add('print-report');
  window.addEventListener('afterprint', cleanUp, { once: true });
  window.print();
  window.setTimeout(cleanUp, 1200);
}

function formatDate(value) {
  if (!value) return 'Not available in this source';
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(parsed);
}

export default function CompanyDossier({ result }) {
  const [showJson, setShowJson] = useState(false);
  if (!result?.company) return null;
  const { cin, company, source, fetchedAt, stale } = result;
  const facts = [
    ['Date of incorporation', formatDate(company.incorporationDate)],
    ['ROC office', display(company.roc)],
    ['Company category', display(company.category)],
    ['Company class', display(company.companyClass)],
    ['State', display(company.state)],
    ['Industry', display(company.industryClassification)],
    ['Authorized capital', company.authorizedCapital ? money(company.authorizedCapital) : display('')],
    ['Paid-up capital', company.paidUpCapital ? money(company.paidUpCapital) : display('')],
    ['Last AGM', display(company.lastAgmDate)],
    ['Last balance sheet', display(company.lastBalanceSheetDate)],
  ];
  const directors = Array.isArray(company.directors) ? company.directors : [];

  return <article id="company-dossier" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_40px_-30px_rgba(15,23,42,.28)] animate-card-in print:shadow-none" aria-labelledby="company-result-title">
    <div className="border-b border-slate-200 px-5 py-5 sm:px-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <p className="mb-1 text-[11px] font-bold uppercase tracking-[.13em] text-blue-700">Company dossier</p>
          <h2 id="company-result-title" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{company.name || 'Company record'}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2"><code className="break-all font-mono text-sm font-semibold tracking-wide text-slate-600">{cin}</code><CopyButton value={cin} label="Copy CIN" /></div>
        </div>
        <span className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset ${statusStyles(company.status)}`}><span className="size-1.5 rounded-full bg-current" />{company.status || 'Status unavailable'}</span>
      </div>
      {stale && <p role="status" className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">Showing the saved record because the data source could not be reached.</p>}
    </div>

    <dl className="grid grid-cols-1 divide-y divide-slate-100 px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-7 lg:grid-cols-4">
      {facts.map(([label, value], index) => <div key={label} className={`py-4 sm:px-3 ${index < 4 ? 'lg:border-b lg:border-slate-100' : ''} ${index % 2 === 0 ? 'sm:pl-0' : ''}`}><dt className="text-xs font-medium text-slate-500">{label}</dt><dd className={`mt-1.5 text-sm font-semibold text-slate-800 ${label.includes('capital') ? 'font-mono tabular-nums' : ''}`}>{value}</dd></div>)}
    </dl>

    <section className="mx-5 border-t border-slate-200 py-5 sm:mx-7" aria-labelledby="registered-office-title">
      <div className="mb-2 flex items-center justify-between gap-3"><h3 id="registered-office-title" className="flex items-center gap-2 text-sm font-bold text-slate-800"><MapPin size={16} className="text-blue-600" aria-hidden="true" />Registered office</h3>{company.address && <CopyButton value={company.address} label="Copy address" />}</div>
      <p className="max-w-4xl text-sm leading-6 text-slate-600">{display(company.address)}</p>
    </section>

    <section className="mx-5 border-t border-slate-200 py-5 sm:mx-7" aria-labelledby="directors-title">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h3 id="directors-title" className="text-sm font-bold text-slate-800">Active directors &amp; signatories</h3><p className="mt-1 text-xs text-slate-500">Director details depend on the available source record.</p></div>{directors.length > 0 && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{directors.length} available</span>}</div>
      {directors.length ? <div className="overflow-x-auto rounded-lg border border-slate-200"><table className="min-w-full text-left text-sm"><thead className="bg-slate-50 text-xs text-slate-500"><tr><th className="px-3 py-2.5 font-semibold">DIN</th><th className="px-3 py-2.5 font-semibold">Full name</th><th className="px-3 py-2.5 font-semibold">Designation</th><th className="px-3 py-2.5 font-semibold">Appointment date</th></tr></thead><tbody className="divide-y divide-slate-100">{directors.map((director, index) => <tr key={`${director.din}-${index}`}><td className="px-3 py-3 font-mono">{director.din}</td><td className="px-3 py-3">{director.name}</td><td className="px-3 py-3">{director.designation}</td><td className="px-3 py-3">{formatDate(director.appointmentDate)}</td></tr>)}</tbody></table></div> : <p className="rounded-lg bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-500">Active director and signatory records are not included in this Company Master Data response.</p>}
    </section>

    <footer className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
      <p className="text-[11px] leading-5 text-slate-500">Source: {source === 'mock' ? 'sample record' : 'data.gov.in · MCA Company Master Data'}<br />Retrieved: {formatDate(fetchedAt)}</p>
      <div className="flex flex-wrap items-center gap-2 print:hidden"><button type="button" onClick={exportReport} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"><FileDown size={15} aria-hidden="true" />Export PDF report</button><button type="button" onClick={() => setShowJson((shown) => !shown)} aria-expanded={showJson} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"><FileJson size={15} aria-hidden="true" />{showJson ? 'Hide raw JSON' : 'View raw JSON'}<ChevronDown size={14} className={showJson ? 'rotate-180 transition' : 'transition'} aria-hidden="true" /></button></div>
    </footer>
    {showJson && <pre className="max-h-80 overflow-auto border-t border-slate-200 bg-slate-950 p-4 text-xs leading-5 text-slate-100 print:block">{JSON.stringify(result, null, 2)}</pre>}
  </article>;
}
