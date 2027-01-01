import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return <footer className="border-t border-stone-200 bg-white print:hidden">
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div className="max-w-2xl"><Link to="/" className="inline-flex items-center gap-2 text-sm font-extrabold tracking-tight text-stone-900"><ShieldCheck size={18} className="text-emerald-800" aria-hidden="true" />CINVerify</Link><p className="mt-3 text-[11px] leading-5 text-stone-500">An independent format decoder, not an official government website. Results explain information encoded in the identifier and do not confirm MCA registration, current company status or current market listing.</p></div>
        <nav aria-label="Footer links" className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-stone-500"><a href="/#how-it-works" className="hover:text-emerald-900">How it works</a><a href="/#cin-structure" className="hover:text-emerald-900">CIN structure</a><a href="/#faq" className="hover:text-emerald-900">FAQ</a></nav>
      </div>
      <div className="mt-6 border-t border-stone-100 pt-4 text-[10px] text-stone-400">© {new Date().getFullYear()} CINVerify · Identifier format helper</div>
    </div>
  </footer>;
}
