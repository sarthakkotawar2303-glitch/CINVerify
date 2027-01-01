import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BatchDecoder from '../components/BatchDecoder.jsx';

export default function Checker() {
  return <main className="min-h-[72vh] bg-stone-50 px-4 py-10 sm:px-6 sm:py-14"><div className="mx-auto max-w-5xl"><Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-stone-500 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-emerald-700"><ArrowLeft size={15} aria-hidden="true" />Back to CINVerify</Link><div className="mb-6 mt-5"><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-800">CIN &amp; LLPIN format checker</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950">Decode a list of identifiers</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">Paste one CIN or LLPIN per line to see the decoded fields and any format issues.</p></div><BatchDecoder /></div></main>;
}
