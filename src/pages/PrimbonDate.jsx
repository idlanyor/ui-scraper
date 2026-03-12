import { useState } from 'react';
import axios from 'axios';
import { Calendar, Search, ArrowRight } from 'lucide-react';

export default function PrimbonDate() {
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
      const { data } = await axios.post('/api/primbon/date', {
        tgl: date.d,
        bln: date.m,
        thn: date.y
      });
      if (data.error) throw new Error(data.error);
      setResult(data.result);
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
            <Calendar className="text-orange-600" size={36} />
            Javanese Date
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Convert Gregorian date to Javanese date.</p>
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
          className="bg-orange-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50"
        >
          {loading ? '...' : 'Convert'}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 text-center space-y-6">
                <div className="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-sm">Conversion Result</div>
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-[var(--text-primary)] flex flex-col md:flex-row items-center justify-center gap-4">
                    <span>{date.d} / {date.m} / {date.y}</span>
                    <ArrowRight className="text-orange-600 rotate-90 md:rotate-0" size={32} />
                    <span className="text-orange-600">{result}</span>
                </h3>
            </div>
        </div>
      )}
    </div>
  );
}
