import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpLeft, ShieldCheck } from 'lucide-react';

export default function Header() {
  const isChecker = useLocation().pathname === '/check';
  return <header className="relative z-20 border-b border-[#dce4e4] bg-[#f9fbfb]/90 print:hidden">
    <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <Link to="/" className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700" aria-label="CIN Checker home"><span className="inline-flex size-8 items-center justify-center rounded-[9px] bg-emerald-800 text-white shadow-sm"><ShieldCheck size={17} strokeWidth={2.3} aria-hidden="true" /></span><span className="text-sm font-bold tracking-tight text-stone-800">CIN Checker</span></Link>
      {isChecker ? <Link to="/" className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#d9e2e3] bg-[#fffefa] px-3.5 text-[11px] font-semibold text-stone-700 transition hover:border-emerald-300 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><ArrowUpLeft size={14} aria-hidden="true" />Introduction</Link> : <Link to="/check" className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#d9e2e3] bg-[#fffefa] px-3.5 text-[11px] font-semibold text-stone-700 transition hover:border-emerald-300 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Open checker <ArrowRight size={14} aria-hidden="true" /></Link>}
    </div>
  </header>;
}
