import { ArrowRight, BadgeCheck, FileInput, ListChecks, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import BatchDecoder from '../components/BatchDecoder.jsx';

const parts = [
  ['L', 'Listing marker', 'Listed'],
  ['17110', 'Industry code', 'Five-digit NIC code'],
  ['MH', 'State code', 'Maharashtra'],
  ['1973', 'Year', 'Incorporation year'],
  ['PLC', 'Company type', 'Public limited company'],
  ['019786', 'ROC number', 'Registration number'],
];

const steps = [
  { icon: FileInput, title: 'Paste your list', text: 'Add CINs and LLPINs, one identifier on each line. Mix both formats in one list.' },
  { icon: ListChecks, title: 'Review every line', text: 'See a clear format result for each entry, including the exact segment that needs correction.' },
  { icon: BadgeCheck, title: 'Read the decoded parts', text: 'Understand the CIN listing marker, state, year, company type and registration number.' },
];

const faqs = [
  { question: 'What formats does the checker accept?', answer: 'A CIN has 21 characters: a listing marker, five digits, a two-letter state code, a four-digit year, a three-letter company type and six digits. An LLPIN has three letters followed by four digits; a hyphen is optional.' },
  { question: 'Does “valid format” confirm that the company or LLP exists?', answer: 'No. This tool checks the identifier structure and decodes the information represented in it. It does not query MCA records or confirm registration, current status or current stock-exchange listing.' },
  { question: 'Why are some fields unavailable for LLPINs?', answer: 'An LLPIN identifies an LLP, but unlike a CIN it does not encode a state, incorporation year or listing marker. The checker labels those fields as not encoded instead of guessing.' },
  { question: 'What happens when a line is malformed?', answer: 'That line is marked separately and the checker names the segment to fix, such as the 21-character length, state code, year, company type or registration number. Other lines are still checked.' },
];

export default function Landing() {
  return <main className="min-h-screen bg-stone-50 text-stone-900">
    <section className="mx-auto max-w-6xl px-4 pb-11 pt-11 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-stone-700 shadow-sm"><ShieldCheck size={14} className="text-emerald-800" aria-hidden="true" />A quick format check for Indian business identifiers</div>
        <h1 className="text-balance text-4xl font-bold tracking-[-.045em] text-stone-950 sm:text-5xl lg:text-[58px] lg:leading-[1.08]">Make sense of a CIN or LLPIN list.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-stone-600 sm:text-lg">Paste one identifier per line. Get a readable breakdown for every valid entry and clear correction notes for the rest.</p>
        <Link to="/check" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">Start checking <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>

      <div className="mx-auto mt-9 max-w-5xl"><BatchDecoder /></div>
      <p className="mx-auto mt-3 max-w-5xl text-center text-[11px] text-stone-500">Runs in your browser. Your pasted list is not sent to a server.</p>
    </section>

    <section id="how-it-works" className="scroll-mt-20 border-y border-stone-200 bg-white py-11 sm:py-13">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">{steps.map(({ icon: Icon, title, text }, index) => <article key={title} className="flex gap-3.5"><span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><Icon size={18} aria-hidden="true" /></span><div><p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Step 0{index + 1}</p><h2 className="mt-1 text-sm font-bold text-stone-900">{title}</h2><p className="mt-1 text-xs leading-5 text-stone-600">{text}</p></div></article>)}</div>
    </section>

    <section id="cin-structure" className="scroll-mt-8 border-b border-stone-200 bg-[#f8f7f2] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">CIN structure</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">Six segments, one company identity</h2><p className="mt-2 text-sm leading-6 text-stone-600">Example CIN: <code className="font-mono font-semibold text-stone-800">L17110MH1973PLC019786</code></p></div>
        <div className="mt-6 grid overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-6">{parts.map(([value, title, note], index) => <div key={title} className={`px-4 py-4 ${index ? 'border-t border-stone-200 sm:border-t-0 lg:border-l' : ''} ${index % 2 ? 'sm:border-l' : ''}`}><code className="font-mono text-xl font-bold tracking-wide text-emerald-900">{value}</code><h3 className="mt-2 text-xs font-bold text-stone-800">{title}</h3><p className="mt-1 text-[11px] leading-4 text-stone-500">{note}</p></div>)}</div>
        <p className="mt-3 text-[11px] leading-5 text-stone-500">The checker verifies the code pattern and common segment values. It does not verify whether a code was issued or whether a company’s current details have changed.</p>
      </div>
    </section>

    <section id="faq" className="scroll-mt-8 bg-white py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[.75fr_1.25fr] lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Help &amp; definitions</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">Frequently asked questions</h2><p className="mt-3 text-sm leading-6 text-stone-600">A few useful details before you review a result.</p></div><div className="divide-y divide-stone-200 border-y border-stone-200">{faqs.map((faq) => <details key={faq.question} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-stone-900 marker:hidden focus-visible:outline-2 focus-visible:outline-emerald-700"><span>{faq.question}</span><span className="text-lg font-normal text-emerald-800 transition group-open:rotate-45">+</span></summary><p className="max-w-2xl pr-8 pt-3 text-sm leading-6 text-stone-600">{faq.answer}</p></details>)}</div></div>
    </section>
  </main>;
}
