import { useState } from 'react';
import axios from 'axios';
import { Search, GraduationCap, User } from 'lucide-react';

export default function Pddikti() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/pddikti/search?q=${encodeURIComponent(query)}`);
      if (data.status === false) throw new Error(data.message);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <GraduationCap className="text-indigo-600" size={36} />
            PDDikti Search
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Cari data mahasiswa di Pangkalan Data Pendidikan Tinggi.</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="relative flex">
        <div className="relative flex-1">
            <User className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Nama Mahasiswa / NIM / Nama PT..." 
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-indigo-600 transition-all font-medium"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-indigo-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 border-2 border-indigo-600"
        >
          {loading ? '...' : <Search size={20} />}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {result && result.data && (
        <div className="space-y-4">
           {result.data.length === 0 ? (
             <div className="text-center p-10 text-[var(--text-secondary)]">Tidak ada data ditemukan.</div>
           ) : (
             result.data.map((item, idx) => (
               <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 hover:border-indigo-600 transition-colors group">
                 <div className="flex flex-col md:flex-row gap-4 justify-between items-start">
                   <div className="space-y-2 flex-1">
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] font-black uppercase bg-indigo-100 text-indigo-800 px-2 py-1">MAHASISWA</span>
                        <span className="text-[10px] font-black uppercase bg-[var(--bg-secondary)] text-[var(--text-secondary)] px-2 py-1">{item.nim}</span>
                      </div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">{item.nama}</h3>
                      <div className="text-sm text-[var(--text-secondary)]">
                        <p><span className="font-bold">Perguruan Tinggi:</span> {item.nama_pt}</p>
                        <p><span className="font-bold">Program Studi:</span> {item.nama_prodi}</p>
                      </div>
                   </div>
                   <div className="text-right text-xs text-indigo-600 font-black">
                      #{idx + 1}
                   </div>
                 </div>
               </div>
             ))
           )}
        </div>
      )}
    </div>
  );
}
