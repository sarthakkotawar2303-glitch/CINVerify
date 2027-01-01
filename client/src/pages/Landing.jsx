import { ArrowRight, BadgeCheck, ClipboardList, ScanSearch } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroIllustration from '../components/HeroIllustration.jsx';

const benefits = [
  { icon: ClipboardList, title: 'Paste many at once', text: 'Put one CIN or LLPIN on each line and check up to 250 together.' },
  { icon: ScanSearch, title: 'Know what is wrong', text: 'See the exact format segment that needs attention on each line.' },
  { icon: BadgeCheck, title: 'Read the number', text: 'Understand the CIN listing marker, state, year and company type.' },
];

export default function Landing() {
  return <main className="min-h-[calc(100vh-68px)] bg-[#edf2f3] text-stone-900">
    <section className="mx-auto grid max-w-6xl items-center gap-5 px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:min-h-[490px] lg:grid-cols-[1fr_.94fr] lg:gap-10 lg:px-8 lg:pt-12">
      <div className="hero-copy relative z-10">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d3e1df] bg-[#f9fbfa] px-3 py-1.5 text-[11px] font-semibold text-stone-700 shadow-sm"><span className="size-1.5 rounded-full bg-emerald-700" />CIN and LLPIN format checker</div>
        <h1 className="max-w-xl text-balance text-[2.65rem] font-extrabold leading-[1.07] tracking-[-.045em] text-stone-950 sm:text-5xl lg:text-[58px]">
          Every company<br />has a code.<br /><span className="text-emerald-800">Read it with<br className="hidden sm:block" /> confidence.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-6 text-stone-600 sm:text-[15px]">Catch a malformed CIN or LLPIN before it reaches a form, invoice or review. Paste your list and get a clear result for every line.</p>
        <Link to="/check" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-emerald-800 px-5 text-sm font-bold text-white shadow-[0_8px_18px_-11px_rgba(36,63,50,.8)] transition hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-emerald-800">Check numbers <ArrowRight size={16} aria-hidden="true" /></Link>
        <p className="mt-3 text-[10px] text-stone-500">Format checking only · No account required</p>
      </div>

      <div className="hero-card relative mx-auto w-full max-w-[470px] lg:justify-self-end">
        <div className="absolute left-[8%] top-[5%] size-[76%] rounded-full bg-[#dce9e8]" aria-hidden="true" />
        <div className="relative z-10 px-1 py-2 sm:px-2"><HeroIllustration /></div>
        <div className="absolute bottom-[11%] left-[4%] hidden items-center gap-2 rounded-full border border-[#d9e2dd] bg-[#fffefa]/95 px-3 py-2 text-[10px] font-semibold text-stone-700 shadow-sm sm:inline-flex"><span className="size-2 rounded-full bg-emerald-700" />Six parts, made easier to read</div>
      </div>
    </section>

    <section aria-label="What the checker helps with" className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="grid gap-3 sm:grid-cols-3">{benefits.map(({ icon: Icon, title, text }) => <article key={title} className="group rounded-xl border border-[#d9e2e3] bg-[#f9fbfb] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#bcd2cb] hover:bg-white hover:shadow-[0_12px_28px_-24px_rgba(45,65,56,.6)] sm:p-4.5"><div className="flex items-start gap-3"><span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#e6efeb] text-emerald-800 transition group-hover:bg-emerald-800 group-hover:text-white"><Icon size={15} aria-hidden="true" /></span><div><h2 className="text-xs font-bold text-stone-800">{title}</h2><p className="mt-1.5 text-[11px] leading-4 text-stone-600">{text}</p></div></div></article>)}</div>
      <p className="mx-auto mt-5 max-w-3xl text-center text-[10px] leading-4 text-stone-500">CINVerify checks identifier structure only. It does not confirm MCA registration, current company status or stock-exchange listing.</p>
    </section>
  </main>;
}
