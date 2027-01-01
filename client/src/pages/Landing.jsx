import { ArrowDownRight, ArrowRight, BadgeCheck, Building2, Code2, FileCheck2, Landmark, ReceiptText, Search, SearchCheck, ShieldCheck, Telescope } from 'lucide-react';
import CompanyLookup from '../components/CompanyLookup.jsx';
import { API_BASE_URL } from '../api/cinApi.js';

const cinParts = [
  { value: 'U', title: 'Listing status', note: 'Listed or unlisted' },
  { value: '65999', title: 'NIC industry code', note: 'Business activity' },
  { value: 'DL', title: 'State code', note: 'Registration state' },
  { value: '2019', title: 'Incorporation year', note: 'Year registered' },
  { value: 'PTC', title: 'Company type', note: 'Private company' },
  { value: '349123', title: 'ROC number', note: 'Registration number' },
];

const useCases = [
  { icon: Building2, title: 'Vendor & KYB onboarding', text: 'Review a company’s registration details as part of your onboarding checks.' },
  { icon: ReceiptText, title: 'Invoice name checks', text: 'Compare the legal company name and CIN on an invoice with the public company record.' },
  { icon: FileCheck2, title: 'Credit & audit reference', text: 'Keep registration details close at hand during routine reviews.' },
  { icon: Telescope, title: 'Startup & market research', text: 'Understand the registration basics behind a company you are researching.' },
];
const steps = [
  { icon: Search, title: 'Enter a CIN or name', text: 'Search by a 21-character CIN or exact registered company name.' },
  { icon: FileCheck2, title: 'Read the registry record', text: 'Review the returned company status and registration details.' },
  { icon: Building2, title: 'Keep a clear reference', text: 'Copy the CIN or address, inspect the response, or print a report.' },
];

const faqs = [
  { question: 'What can I see in a company lookup?', answer: 'CINVerify breaks down the CIN and shows the available company name, status, incorporation date, ROC, registered address, category, class, and capital details in one record.' },
  { question: 'Can I look up a company by name?', answer: 'Yes. Enter the exact registered company name as it appears in the public company master data. You can also try one of the sample companies below the search box.' },
  { question: 'How can I save or reuse a result?', answer: 'Copy the CIN or registered address, open the raw JSON response, or use “Export PDF report” to print or save a copy from your browser.' },
  { question: 'Where does the company information come from?', answer: 'Company details are retrieved from the public MCA Company Master Data resource on data.gov.in. The record shows when CINVerify retrieved it; source updates may arrive on a different schedule.' },
];

export default function Landing() {
  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <section className="mx-auto max-w-6xl px-4 pb-7 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm"><Landmark size={14} className="text-blue-700" aria-hidden="true" /><span>Public MCA company data via data.gov.in <span className="mx-1 text-slate-300">·</span> No CAPTCHA</span></div>
        <h1 className="text-balance text-4xl font-bold tracking-[-.045em] text-slate-950 sm:text-5xl lg:text-[56px] lg:leading-[1.08]">Verify any Indian company by CIN or name in seconds</h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">Check a company’s registration status, incorporation date, ROC, registered address, and capital details from the public company master data.</p>
      </div>

      <div className="mt-8 sm:mt-9"><CompanyLookup /></div>

      <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-x-7 gap-y-2 border-t border-slate-200/80 pt-4 text-[11px] font-semibold text-slate-500 sm:text-xs">
        <span className="inline-flex items-center gap-2"><Landmark size={15} className="text-blue-600" aria-hidden="true" />Public ROC &amp; MCA records</span>
        <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-blue-600" aria-hidden="true" />No login required</span>
        <span className="inline-flex items-center gap-2"><SearchCheck size={15} className="text-blue-600" aria-hidden="true" />A clear starting point for KYB</span>
      </div>
    </section>

    <section id="how-it-works" className="scroll-mt-20 border-b border-slate-200 bg-white py-11 sm:py-13">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><div className="grid gap-5 sm:grid-cols-3 sm:gap-7">{steps.map(({ icon: Icon, title, text }, index) => <article key={title} className="flex gap-3.5"><span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon size={17} aria-hidden="true" /></span><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Step 0{index + 1}</p><h2 className="mt-1 text-sm font-bold text-slate-900">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-600">{text}</p></div></article>)}</div></div>
    </section>

    <section id="cin-structure" className="scroll-mt-8 border-y border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-blue-700">CIN structure</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Anatomy of a 21-character CIN</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Each segment carries a different piece of a company’s registration identity.</p></div><span className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-500"><BadgeCheck size={14} className="text-blue-600" aria-hidden="true" />Illustrative format</span></div>
        <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="grid grid-cols-2 divide-x divide-y divide-slate-200 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">{cinParts.map((part, index) => <div key={part.title} className="group relative min-h-32 px-4 py-5 transition-colors hover:bg-blue-50/50 sm:px-5"><span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Part 0{index + 1}</span><p className="mt-2 font-mono text-2xl font-bold tracking-wide text-blue-700">{part.value}</p><h3 className="mt-2 text-xs font-bold text-slate-800">{part.title}</h3><p className="mt-1 text-[11px] leading-4 text-slate-500">{part.note}</p></div>)}</div><div className="border-t border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs tracking-wider text-slate-500 sm:px-5">U 65999 DL 2019 PTC 349123</div></div>
      </div>
    </section>

    <section id="use-cases" className="scroll-mt-8 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl"><p className="text-xs font-bold uppercase tracking-[.14em] text-blue-700">Built for everyday checks</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Built for fast compliance &amp; due diligence</h2><p className="mt-2 text-sm leading-6 text-slate-600">Keep a company’s public registration information easy to review and share.</p></div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{useCases.map(({ icon: Icon, title, text }) => <article key={title} className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"><span className="inline-flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white"><Icon size={19} aria-hidden="true" /></span><h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p></article>)}</div>
      </div>
    </section>

    <section id="developer-api" className="scroll-mt-8 pb-14 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><div className="overflow-hidden rounded-2xl bg-slate-900 shadow-xl shadow-slate-900/10"><div className="grid lg:grid-cols-[1fr_.9fr]">
        <div className="p-6 sm:p-9 lg:p-11"><span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-[11px] font-semibold text-slate-300"><Code2 size={14} className="text-blue-300" aria-hidden="true" />For product &amp; compliance teams</span><h2 className="mt-5 max-w-lg text-2xl font-bold tracking-tight text-white sm:text-3xl">Bring company checks into your workflow.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">The API supports individual company CIN lookups and returns the registration fields available in the public source.</p><a href={`${API_BASE_URL}/v1/company/U27900GJ2025PTC166696`} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">View a sample response<ArrowRight size={16} aria-hidden="true" /></a></div>
        <div className="border-t border-slate-700 bg-slate-950/50 p-5 sm:p-7 lg:border-l lg:border-t-0 lg:p-8"><div className="mb-3 flex items-center gap-2"><span className="size-2 rounded-full bg-red-400" /><span className="size-2 rounded-full bg-amber-400" /><span className="size-2 rounded-full bg-emerald-400" /><span className="ml-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">JSON preview</span></div><pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-[11px] leading-6 text-slate-300"><code><span className="text-emerald-300">GET</span> /v1/company/{'{cin}'}{ '\n' }{ '{' }{ '\n' }  <span className="text-blue-300">"cin"</span>: <span className="text-amber-200">"L22210MH1995PLC084781"</span>,{ '\n' }  <span className="text-blue-300">"company"</span>: {'{'}{ '\n' }    <span className="text-blue-300">"name"</span>: <span className="text-amber-200">"TATA CONSULTANCY SERVICES LIMITED"</span>,{ '\n' }    <span className="text-blue-300">"status"</span>: <span className="text-amber-200">"Active"</span>{ '\n' }  {'}' }{ '\n' }{ '}' }</code></pre><p className="mt-3 text-[10px] leading-4 text-slate-500">Response fields reflect the connected Company Master Data resource.</p></div>
      </div></div></div>
    </section>

    <section id="faq" className="scroll-mt-8 border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[.75fr_1.25fr] lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-blue-700">Help &amp; definitions</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Frequently asked questions</h2><p className="mt-3 text-sm leading-6 text-slate-600">Quick answers about searching and using a company record.</p></div><div className="divide-y divide-slate-200 border-y border-slate-200">{faqs.map((faq) => <details key={faq.question} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900 marker:hidden focus-visible:outline-2 focus-visible:outline-blue-600"><span>{faq.question}</span><ArrowDownRight size={16} className="shrink-0 text-slate-400 transition group-open:rotate-45 group-open:text-blue-600" aria-hidden="true" /></summary><p className="max-w-2xl pr-8 pt-3 text-sm leading-6 text-slate-600">{faq.answer}</p></details>)}</div></div>
    </section>
  </main>;
}
