import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CompanyLookup from '../components/CompanyLookup.jsx';

export default function Checker() {
  return <main className="min-h-[72vh] bg-slate-50 px-4 py-10 sm:px-6 sm:py-14"><div className="mx-auto max-w-5xl"><Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"><ArrowLeft size={15} aria-hidden="true" />Back to CINVerify</Link><div className="mb-6 mt-5"><p className="text-xs font-bold uppercase tracking-[.14em] text-blue-700">Company lookup</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Verify a company</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Look up a company by CIN or exact registered name and review its available public details.</p></div><CompanyLookup compact /></div></main>;
}
