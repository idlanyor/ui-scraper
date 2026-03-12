import { useState } from 'react';
import axios from 'axios';
import { Search, Book, BookOpen } from 'lucide-react';

export default function Kbbi() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!word) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/kbbi/${word}`);
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Book className="text-emerald-600" size={36} />
            KBBI Daring
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Kamus Besar Bahasa Indonesia.</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="relative flex">
        <div className="relative flex-1">
            <BookOpen className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Cari kata (misal: 'cinta')..." 
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-emerald-600 transition-all font-medium"
              value={word}
              onChange={(e) => setWord(e.target.value)}
            />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-emerald-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 border-2 border-emerald-600"
        >
          {loading ? '...' : <Search size={20} />}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 md:p-12 space-y-8 animate-in slide-in-from-bottom-4 duration-500 relative overflow-hidden">
           <div className="flex items-center space-x-4 border-b-2 border-[var(--border-color)] pb-6 relative z-10">
             <div className="bg-emerald-600/10 p-3 border-2 border-emerald-600 text-emerald-600">
                <BookOpen size={32} />
             </div>
             <div>
                <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">Entri Kata</div>
                <h3 className="text-4xl font-black text-[var(--text-primary)] capitalize tracking-tight">{result.word}</h3>
             </div>
           </div>

           <div className="space-y-6 relative z-10">
             {result.meanings.map((m, idx) => (
               <div key={idx} className="flex gap-6 group">
                  <span className="text-emerald-600 font-black text-2xl select-none opacity-50 group-hover:opacity-100 transition-opacity">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="flex flex-wrap gap-2">
                      {m.class.split(', ').map((c, i) => (
                        <span key={i} className="text-[10px] font-black uppercase bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)] px-2 py-1 tracking-wider">{c}</span>
                      ))}
                      <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider flex items-center">{m.label}</span>
                    </div>
                    <p className="text-[var(--text-primary)] leading-relaxed font-serif text-lg">{m.definition}</p>
                  </div>
               </div>
             ))}
           </div>
           
           <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
              <Book size={300} />
           </div>
        </div>
      )}
    </div>
  );
}
