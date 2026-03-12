import { useState } from 'react';
import axios from 'axios';
import { Calendar, Search } from 'lucide-react';

export default function Weton() {
  const [date, setDate] = useState({ d: '', m: '', y: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!date.d || !date.m || !date.y) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/weton?tgl=${date.d}&bln=${date.m}&thn=${date.y}`);
      if (data.error) throw new Error(data.error);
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
            <Calendar className="text-yellow-600" size={36} />
            Javanese Weton
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Primbon calculator for character & fortune.</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="flex gap-0 bg-[var(--bg-primary)] p-0 border-2 border-[var(--border-color)]">
        <input 
          type="number" placeholder="DD" 
          className="w-24 bg-[var(--bg-secondary)] border-r-2 border-[var(--border-color)] px-4 py-4 text-center focus:outline-none focus:bg-[var(--bg-primary)] transition-all font-bold text-[var(--text-primary)]"
          value={date.d} onChange={e => setDate({...date, d: e.target.value})}
        />
        <select 
          className="flex-1 bg-[var(--bg-secondary)] border-r-2 border-[var(--border-color)] px-4 py-4 focus:outline-none focus:bg-[var(--bg-primary)] transition-all font-bold text-[var(--text-primary)] appearance-none cursor-pointer"
          value={date.m} onChange={e => setDate({...date, m: e.target.value})}
        >
            <option value="">Month</option>
            {['January','February','March','April','May','June','July','August','September','October','November','December'].map((m, i) => (
                <option key={i} value={i+1}>{m}</option>
            ))}
        </select>
        <input 
          type="number" placeholder="YYYY" 
          className="w-28 bg-[var(--bg-secondary)] border-r-2 border-[var(--border-color)] px-4 py-4 text-center focus:outline-none focus:bg-[var(--bg-primary)] transition-all font-bold text-[var(--text-primary)]"
          value={date.y} onChange={e => setDate({...date, y: e.target.value})}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-yellow-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50"
        >
          {loading ? '...' : 'Check'}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="grid md:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
            {/* Main Info */}
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 space-y-8">
                <div className="flex items-center space-x-3 pb-6 border-b-2 border-[var(--border-color)]">
                    <Calendar className="text-yellow-600" size={24} />
                    <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text-primary)]">{result.tanggal}</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[var(--bg-secondary)] p-4 border-2 border-[var(--border-color)]">
                        <div className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest mb-1">Day Character</div>
                        <div className="font-bold text-yellow-600 text-lg">{result.watak_hari}</div>
                    </div>
                    <div className="bg-[var(--bg-secondary)] p-4 border-2 border-[var(--border-color)]">
                        <div className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest mb-1">Dragon Direction</div>
                        <div className="font-bold text-yellow-600 text-lg">{result.naga_hari}</div>
                    </div>
                </div>

                <div>
                    <div className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest mb-3">Neptu Count</div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                        {Object.entries(result.neptu).map(([k,v]) => (
                            <div key={k} className="bg-[var(--bg-secondary)] px-3 py-2 border-2 border-[var(--border-color)] flex flex-col items-center justify-center text-center">
                                <span className="text-[var(--text-secondary)] font-bold uppercase">{k}</span> 
                                <span className="font-black text-[var(--text-primary)] text-lg">{v}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest mb-2">Good Hours</div>
                    <div className="text-sm bg-[var(--bg-secondary)] p-4 border-2 border-[var(--border-color)] text-[var(--text-primary)] font-medium leading-relaxed">{result.jam_baik}</div>
                </div>
            </div>

            {/* Detailed Info */}
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 space-y-8">
                <div>
                    <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-primary)] mb-4 border-l-4 border-yellow-600 pl-4">Birth Character</h3>
                    <p className="text-[var(--text-primary)] text-sm leading-loose whitespace-pre-line font-medium text-justify">{result.watak_kelahiran}</p>
                </div>
                
                <div>
                     <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-primary)] mb-4 border-l-4 border-emerald-600 pl-4">Fortune Forecast</h3>
                     <div className="h-80 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                        {result.nasib_rejeki.map((item, idx) => (
                            <div key={idx} className="flex gap-4 text-sm border-b-2 border-[var(--border-color)] pb-3 last:border-0">
                                <span className="text-emerald-600 font-black uppercase w-20 shrink-0 text-xs tracking-wider pt-1">Age {item.usia}</span>
                                <span className="text-[var(--text-primary)] font-medium leading-relaxed">{item.ramalan}</span>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
