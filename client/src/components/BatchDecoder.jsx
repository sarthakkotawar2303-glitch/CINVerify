import { useMemo, useState } from 'react';
import { AlertCircle, Check, ClipboardList, RotateCcw, ScanSearch } from 'lucide-react';
import { decodeList } from '../utils/decodeIdentifiers.js';

const SAMPLE = 'L17110MH1973PLC019786\nAAA-1234\nL17110MH1973PLC01978';

function ResultCard({ result }) {
  const fields = result.details ? [
    ['Entity', result.details.entityType],
    ['Listed / unlisted', result.details.listing],
    ['State', result.details.state],
    ['Year of incorporation', result.details.year],
    ['Company type', result.details.companyType],
    ['Industry code', result.details.industry],
    ['ROC registration number', result.details.registrationNumber],
  ] : [];

  return <article className={`rounded-xl border bg-white p-4 shadow-sm sm:p-5 ${result.valid ? 'border-stone-200' : 'border-rose-200'}`}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[.14em] text-stone-500">Line {result.lineNumber} · {result.kind === 'Unknown' ? 'Unrecognized identifier' : result.kind}</p>
        <code className="mt-1 block break-all font-mono text-sm font-semibold tracking-wide text-stone-900">{result.input || '(empty)'}</code>
      </div>
      <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${result.valid ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`}>
        {result.valid ? <Check size={13} aria-hidden="true" /> : <AlertCircle size={13} aria-hidden="true" />}
        {result.valid ? 'Valid format' : 'Needs correction'}
      </span>
    </div>
    {result.valid ? <dl className="mt-4 grid grid-cols-1 gap-x-5 gap-y-3 border-t border-stone-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-[11px] font-medium text-stone-500">{label}</dt><dd className={`mt-0.5 break-words text-sm font-semibold text-stone-800 ${label === 'Industry code' || label === 'ROC registration number' ? 'font-mono tabular-nums' : ''}`}>{value}</dd></div>)}
    </dl> : <ul className="mt-4 space-y-2 border-t border-rose-100 pt-3" aria-label="Validation issues">
      {result.issues.map((item, index) => <li key={`${item.segment}-${index}`} className="flex gap-2 text-sm leading-5 text-rose-800"><span className="shrink-0 font-semibold">{item.segment}:</span><span className="break-words">{item.message}</span></li>)}
    </ul>}
  </article>;
}

export default function BatchDecoder() {
  const [text, setText] = useState('');
  const [analyzed, setAnalyzed] = useState(false);
  const [batch, setBatch] = useState(null);
  const [formError, setFormError] = useState('');
  const count = useMemo(() => text.split(/\r?\n/).filter((line) => line.trim()).length, [text]);

  function analyze(event) {
    event.preventDefault();
    if (!text.trim()) {
      setAnalyzed(false);
      setBatch(null);
      setFormError('Paste at least one CIN or LLPIN. Put each identifier on its own line.');
      return;
    }
    setFormError('');
    setBatch(decodeList(text));
    setAnalyzed(true);
  }

  function clear() {
    setText('');
    setBatch(null);
    setFormError('');
    setAnalyzed(false);
  }

  const validCount = batch?.results.filter((result) => result.valid).length ?? 0;
  const invalidCount = batch ? batch.results.length - validCount : 0;

  return <section id="batch-check" className="scroll-mt-24" aria-labelledby="batch-heading">
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-[0_16px_38px_-30px_rgba(44,58,48,.36)] sm:p-6 lg:p-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-[11px] font-bold uppercase tracking-[.15em] text-emerald-800">Batch decoder</p><h2 id="batch-heading" className="mt-1 text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">Paste your identifiers</h2><p className="mt-1 text-sm leading-6 text-stone-600">One CIN or LLPIN per line. We’ll check every line separately.</p></div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setText(SAMPLE); setBatch(null); setAnalyzed(false); setFormError(''); }} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><ClipboardList size={14} aria-hidden="true" />Load examples</button>
          <button type="button" onClick={clear} disabled={!text && !batch} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-stone-600 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><RotateCcw size={14} aria-hidden="true" />Clear</button>
        </div>
      </div>

      <form onSubmit={analyze} className="mt-5">
        <label htmlFor="identifier-list" className="mb-2 block text-xs font-bold text-stone-700">CINs and LLPINs</label>
        <textarea id="identifier-list" value={text} onChange={(event) => { setText(event.target.value); setBatch(null); setAnalyzed(false); setFormError(''); }} rows={6} spellCheck="false" autoCapitalize="characters" placeholder={'L17110MH1973PLC019786\nAAA-1234'} aria-describedby="identifier-help" aria-invalid={Boolean(formError)} className={`block w-full resize-y rounded-xl border bg-[#fcfbf7] px-4 py-3 font-mono text-sm leading-7 text-stone-900 outline-none transition placeholder:font-sans placeholder:text-stone-400 focus:bg-white focus:ring-4 ${formError ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : 'border-stone-300 focus:border-emerald-600 focus:ring-emerald-100'}`} />
        <div className="mt-2 flex flex-col gap-2 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p id="identifier-help">CIN: 21 characters. LLPIN: 3 letters and 4 digits, with an optional hyphen. Up to 250 lines / 20,000 characters.</p>
          <span className="font-medium tabular-nums">{count} {count === 1 ? 'identifier' : 'identifiers'} · {text.length.toLocaleString()} characters</span>
        </div>
        {formError && <p role="alert" className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-800">{formError}</p>}
        <div className="mt-4 flex flex-col gap-3 border-t border-stone-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[11px] leading-5 text-stone-500">Checks format only. It doesn’t confirm that an identifier is registered or that company status is current.</p>
          <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"><ScanSearch size={17} aria-hidden="true" />Decode list</button>
        </div>
      </form>
    </div>

    {analyzed && batch && <section className="result-enter mt-5" aria-labelledby="results-heading">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[.15em] text-emerald-800">Results</p><h2 id="results-heading" className="mt-1 text-xl font-bold tracking-tight text-stone-900">Identifier breakdown</h2></div>{!batch.tooLong && batch.results.length > 0 && <p className="text-xs font-semibold text-stone-600" aria-live="polite"><span className="text-emerald-800">{validCount} valid</span><span className="px-2 text-stone-300">·</span><span className={invalidCount ? 'text-rose-800' : ''}>{invalidCount} invalid</span></p>}</div>
      {batch.notice && <p role="status" className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-5 text-amber-900">{batch.notice}</p>}
      {batch.results.length > 0 ? <div className="space-y-3">{batch.results.map((result) => <ResultCard key={`${result.lineNumber}-${result.normalized}`} result={result} />)}</div> : !batch.tooLong && <p className="rounded-xl border border-stone-200 bg-white px-4 py-5 text-sm text-stone-600">No non-empty lines to analyze. Add an identifier and try again.</p>}
      {batch.results.length > 0 && <p className="mt-3 rounded-lg bg-stone-100 px-3 py-2.5 text-[11px] leading-5 text-stone-600">L and U are the CIN listing markers encoded in the identifier. A CIN/LLPIN format check does not verify current exchange listing, MCA registration, or company status.</p>}
    </section>}
  </section>;
}
