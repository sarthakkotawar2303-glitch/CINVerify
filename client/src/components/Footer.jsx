import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return <footer className="border-t border-slate-200 bg-white print:hidden">
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
        <div className="max-w-lg"><Link to="/" className="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-slate-900"><ShieldCheck size={18} className="text-blue-600" aria-hidden="true" />CINVerify</Link><p id="disclaimer" className="mt-3 text-[11px] leading-5 text-slate-500">CINVerify is an independent tool and is not an official government website or affiliated with the Ministry of Corporate Affairs. Company details are sourced from public MCA filings made available through data.gov.in for informational and verification purposes. Source records may not be current or complete.</p></div>
        <nav aria-label="Footer links" className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-slate-500"><a href="/#how-it-works" className="hover:text-blue-700">How it works</a><a href="/#cin-structure" className="hover:text-blue-700">CIN structure</a><a href="/#faq" className="hover:text-blue-700">FAQ</a></nav>
      </div>
      <div className="mt-6 border-t border-slate-100 pt-4 text-[10px] text-slate-400">© {new Date().getFullYear()} CINVerify · Public record lookup for informational use</div>
    </div>
  </footer>;
}
