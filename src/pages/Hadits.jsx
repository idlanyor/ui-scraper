import { useState } from 'react';
import axios from 'axios';
import { BookOpen, Search, Bookmark } from 'lucide-react';

const COLLECTIONS = [
  { id: 'bukhari', name: 'Shahih Bukhari' },
  { id: 'muslim', name: 'Shahih Muslim' },
  { id: 'abudaud', name: 'Sunan Abu Daud' },
  { id: 'tirmidzi', name: 'Sunan Tirmidzi' },
  { id: 'nasai', name: 'Sunan Nasai' },
  { id: 'ibnumajah', name: 'Sunan Ibnu Majah' },
  { id: 'malik', name: 'Muwatha Malik' },
  { id: 'ahmad', name: 'Musnad Ahmad' },
  { id: 'darimi', name: 'Sunan Darimi' }
];

export default function Hadits() {
  const [collection, setCollection] = useState('bukhari');
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!number) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/hadits/${collection}/${number}`);
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <BookOpen className="text-emerald-600" size={36} />
            Hadits Collection
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Authentic Prophetic Traditions.</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 bg-[var(--bg-primary)] p-6 border-2 border-[var(--border-color)]">
        <div className="flex-1 space-y-2">
            <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">Collection</label>
            <select 
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] px-4 py-3 focus:outline-none focus:border-emerald-600 text-[var(--text-primary)] font-bold transition-all"
              value={collection} onChange={e => setCollection(e.target.value)}
            >
                {COLLECTIONS.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>
        </div>
        <div className="flex-1 space-y-2">
            <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">Number</label>
            <input 
              type="number" placeholder="No. Hadits (e.g., 1)" 
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] px-4 py-3 focus:outline-none focus:border-emerald-600 text-[var(--text-primary)] font-bold transition-all"
              value={number} onChange={e => setNumber(e.target.value)}
            />
        </div>
        <div className="flex items-end">
            <button 
              type="submit" 
              disabled={loading}
              className="h-[52px] w-full md:w-auto bg-emerald-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? 'Searching...' : <><Search size={16} /> SEARCH</>}
            </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 md:p-12 space-y-8 relative overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
           <div className="absolute top-0 right-0 p-8 opacity-5">
                <BookOpen size={200} className="text-[var(--text-primary)]" />
           </div>

           <div className="border-b-2 border-[var(--border-color)] pb-6 relative z-10">
             <div className="flex items-center gap-2 text-emerald-600 font-black uppercase tracking-widest text-xs mb-2">
                <Bookmark size={14} />
                <span>Result Found</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-[var(--text-primary)] uppercase tracking-tight">{result.title}</h3>
             <p className="text-[var(--text-secondary)] font-bold uppercase tracking-wider text-xs mt-2">{result.chapter}</p>
           </div>

           <div className="space-y-8 relative z-10">
              <p className="text-right font-arabic text-3xl md:text-4xl leading-[2] text-[var(--text-primary)]" dir="rtl">
                  {result.arabic}
              </p>
              <div className="bg-[var(--bg-secondary)] p-8 border-l-4 border-emerald-600">
                  <h4 className="text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest mb-4">Translation</h4>
                  <p className="text-[var(--text-primary)] leading-relaxed font-medium text-lg">
                      "{result.translation}"
                  </p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
