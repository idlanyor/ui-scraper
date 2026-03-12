import { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, TrendingUp, TrendingDown, Coins, ArrowRightLeft, RefreshCw, Landmark } from 'lucide-react';

export default function Finance() {
  const [kurs, setKurs] = useState([]);
  const [emas, setEmas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Conversion state
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('IDR');
  const [convResult, setConvResult] = useState(null);
  const [convLoading, setConvLoading] = useState(false);

  const currencies = [
    'USD', 'IDR', 'EUR', 'GBP', 'JPY', 'SGD', 'MYR', 'AUD', 'CNY', 'HKD', 'SAR', 'KRW'
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [kursRes, emasRes] = await Promise.all([
        axios.get('/api/finance/kurs'),
        axios.get('/api/finance/emas')
      ]);
      setKurs(kursRes.data);
      setEmas(emasRes.data);
    } catch (err) {
      setError('Gagal memuat data finansial');
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async (e) => {
    if (e) e.preventDefault();
    setConvLoading(true);
    try {
      const { data } = await axios.get(`/api/finance/convert?amount=${amount}&from=${from}&to=${to}`);
      setConvResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setConvLoading(false);
    }
  };

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Landmark className="text-[var(--accent-color)]" size={36} />
            Market Data
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Real-time exchange rates, gold prices & tools.</p>
        </div>
        <button 
          onClick={fetchData}
          className="flex items-center gap-2 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] px-6 py-3 font-black uppercase tracking-widest text-[10px] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Currency Converter Card */}
      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 space-y-8">
        <div className="flex items-center gap-3 text-lg font-black uppercase tracking-tight text-[var(--accent-color)] border-b-2 border-[var(--border-color)] pb-4">
          <ArrowRightLeft size={24} />
          <span>Currency Converter</span>
        </div>
        
        <form onSubmit={handleConvert} className="grid md:grid-cols-7 gap-4 items-end">
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">Amount</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] focus:border-[var(--accent-color)] focus:outline-none transition-all font-bold"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">From</label>
            <select 
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] focus:border-[var(--accent-color)] focus:outline-none transition-all font-bold"
            >
              {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">To</label>
            <select 
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] focus:border-[var(--accent-color)] focus:outline-none transition-all font-bold"
            >
              {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="md:col-span-1">
            <button 
                type="submit"
                disabled={convLoading}
                className="w-full h-[60px] bg-[var(--accent-color)] hover:opacity-90 text-white font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 flex items-center justify-center"
            >
                {convLoading ? <RefreshCw size={18} className="animate-spin" /> : <span>GO</span>}
            </button>
          </div>
        </form>

        {convResult && !convResult.error && (
          <div className="mt-8 p-8 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-[var(--text-secondary)] font-bold uppercase tracking-wider text-xs mb-2">{convResult.amount} {convResult.from} EQUALS</div>
                <div className="text-4xl md:text-6xl font-black text-[var(--text-primary)] tracking-tighter">
                  {convResult.result.toLocaleString('id-ID', { maximumFractionDigits: 2 })} <span className="text-[var(--accent-color)] text-2xl md:text-4xl align-top">{convResult.to}</span>
                </div>
              </div>
              <div className="text-right border-l-2 border-[var(--border-color)] pl-6">
                <div className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest mb-1">Exchange Rate</div>
                <div className="text-xl font-mono font-bold text-[var(--text-primary)]">1 {convResult.from} = {convResult.rate.toLocaleString('id-ID', { maximumFractionDigits: 4 })} {convResult.to}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[var(--accent-color)] border-t-transparent animate-spin" />
          <span className="font-black uppercase tracking-widest text-xs">Fetching Market Data</span>
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Kurs Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-[var(--text-primary)]">
              <DollarSign className="text-[var(--accent-color)]" size={24} />
              <span>Exchange Rates (BCA)</span>
            </div>
            <div className="border-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[var(--bg-secondary)] text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] border-b-2 border-[var(--border-color)]">
                    <th className="p-4">Currency</th>
                    <th className="p-4 text-right">Sell (IDR)</th>
                    <th className="p-4 text-right">Buy (IDR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[var(--border-color)]">
                  {kurs.length > 0 ? kurs.map((item, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-secondary)] transition-colors group">
                      <td className="p-4 font-black text-[var(--text-primary)]">{item.currency}</td>
                      <td className="p-4 font-mono font-bold text-red-500 text-right">{item.jual}</td>
                      <td className="p-4 font-mono font-bold text-emerald-500 text-right">{item.beli}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="3" className="p-10 text-center text-[var(--text-secondary)] italic">Data not available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Emas Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xl font-black uppercase tracking-tight text-[var(--text-primary)]">
              <Coins className="text-yellow-500" size={24} />
              <span>Gold Price (Antam)</span>
            </div>
            {emas && !emas.error ? (
              <div className="space-y-6">
                <div className="bg-[var(--bg-primary)] border-2 border-yellow-500 p-8 text-center space-y-2 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-yellow-500/5 group-hover:bg-yellow-500/10 transition-colors"></div>
                   <div className="relative z-10">
                       <div className="text-[var(--text-secondary)] text-xs uppercase font-black tracking-[0.3em]">Base Price (1 gr)</div>
                       <div className="text-5xl font-black text-[var(--text-primary)] my-4">{emas.hargaUtama}</div>
                       <div className={`inline-flex items-center gap-2 px-4 py-2 border-2 text-xs font-bold uppercase tracking-wider ${emas.perubahan?.includes('-') ? 'border-red-500 text-red-500 bg-red-500/10' : 'border-emerald-500 text-emerald-500 bg-emerald-500/10'}`}>
                          {emas.perubahan?.includes('-') ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                          <span>{emas.perubahan}</span>
                       </div>
                   </div>
                </div>

                <div className="border-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
                  <div className="p-4 border-b-2 border-[var(--border-color)] font-black text-xs uppercase tracking-widest bg-[var(--bg-secondary)] text-[var(--text-secondary)]">Price Breakdown by Weight</div>
                  <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left">
                      <tbody className="divide-y-2 divide-[var(--border-color)]">
                        {emas.detail?.map((item, idx) => (
                          <tr key={idx} className="hover:bg-[var(--bg-secondary)] transition-colors">
                            <td className="p-4 text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider">{item.ukuran}</td>
                            <td className="p-4 font-mono text-[var(--text-primary)] font-bold text-right">{item.harga}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : emas?.error ? (
              <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-6 text-yellow-600 text-center">
                <Coins className="mx-auto mb-2 opacity-50" size={32} />
                <p className="font-bold">{emas.error}</p>
              </div>
            ) : (
              <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-10 text-center text-[var(--text-secondary)] font-medium italic">
                Gold data unavailable
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
