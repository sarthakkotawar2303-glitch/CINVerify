import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu, ShieldCheck, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [['How it works', '/#how-it-works'], ['CIN structure', '/#cin-structure'], ['FAQ', '/#faq']];
  return <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm print:hidden">
    <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <Link to="/" className="group inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600" aria-label="CINVerify home"><span className="inline-flex size-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20"><ShieldCheck size={20} strokeWidth={2.3} aria-hidden="true" /></span><span className="text-[17px] font-extrabold tracking-[-.04em] text-slate-950">CIN<span className="text-blue-600">Verify</span></span></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">{links.map(([label, href]) => <a key={label} href={href} className="text-xs font-semibold text-slate-600 transition hover:text-blue-700">{label}</a>)}</nav>
      <div className="flex items-center gap-2"><a href="/#developer-api" className="hidden min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600 sm:inline-flex">Developer API<ArrowUpRight size={13} aria-hidden="true" /></a><button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:hidden">{menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}</button></div>
    </div>
    {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-4 py-2 md:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-700">{label}</a>)}<a href="/#developer-api" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50">Developer API</a></nav>}
  </header>;
}
