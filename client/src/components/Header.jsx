import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, ScanSearch, ShieldCheck, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [['How it works', '/#how-it-works'], ['CIN structure', '/#cin-structure'], ['FAQ', '/#faq']];
  return <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#fffefa]/95 backdrop-blur-sm print:hidden">
    <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <Link to="/" className="group inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700" aria-label="CINVerify home"><span className="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-800 text-white shadow-sm"><ShieldCheck size={20} strokeWidth={2.3} aria-hidden="true" /></span><span className="text-[17px] font-extrabold tracking-[-.04em] text-stone-900">CIN<span className="text-emerald-800">Verify</span></span></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">{links.map(([label, href]) => <a key={label} href={href} className="text-xs font-semibold text-stone-600 transition hover:text-emerald-900">{label}</a>)}</nav>
      <div className="flex items-center gap-2"><Link to="/check" className="hidden min-h-10 items-center gap-2 rounded-lg bg-emerald-800 px-4 text-xs font-bold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 sm:inline-flex"><ScanSearch size={15} aria-hidden="true" />Check identifiers</Link><button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} className="inline-flex size-10 items-center justify-center rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 md:hidden">{menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}</button></div>
    </div>
    {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-stone-100 bg-white px-4 py-2 md:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50 hover:text-emerald-900">{label}</a>)}<Link to="/check" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50">Check identifiers</Link></nav>}
  </header>;
}
