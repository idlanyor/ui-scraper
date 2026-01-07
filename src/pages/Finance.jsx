import { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, TrendingUp, TrendingDown, Coins, ArrowRightLeft, RefreshCw } from 'lucide-react';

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
    <div className="space-y-8 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">Informasi Finansial</h2>
          <p className="text-gray-400">Kurs Rupiah, Harga Emas & Konversi Mata Uang</p>
        </div>
        <button 
          onClick={fetchData}
          className="flex items-center space-x-2 text-sm bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors border border-gray-700"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Currency Converter Card */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center space-x-2 text-xl font-bold text-green-400 mb-6">
          <ArrowRightLeft size={24} />
          <span>Konversi Mata Uang</span>
        </div>
        
        <form onSubmit={handleConvert} className="grid md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-xs text-gray-500 uppercase font-bold">Jumlah</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg p-2.5 text-white focus:border-green-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-gray-500 uppercase font-bold">Dari</label>
            <select 
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg p-2.5 text-white focus:border-green-500 focus:outline-none transition-colors"
            >
              {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-gray-500 uppercase font-bold">Ke</label>
            <select 
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg p-2.5 text-white focus:border-green-500 focus:outline-none transition-colors"
            >
              {currencies.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button 
            type="submit"
            disabled={convLoading}
            className="bg-green-600 hover:bg-green-500 text-white font-bold py-2.5 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {convLoading ? <RefreshCw size={18} className="animate-spin" /> : <span>Konversi Sekarang</span>}
          </button>
        </form>

        {convResult && !convResult.error && (
          <div className="mt-8 p-6 bg-gray-950 rounded-xl border border-green-900/30 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-gray-400 text-sm mb-1">{convResult.amount} {convResult.from} sama dengan</div>
                <div className="text-4xl font-black text-white">
                  {convResult.result.toLocaleString('id-ID', { maximumFractionDigits: 2 })} <span className="text-green-500">{convResult.to}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500 uppercase font-bold mb-1">Kurs Saat Ini</div>
                <div className="text-lg font-mono text-gray-300">1 {convResult.from} = {convResult.rate.toLocaleString('id-ID', { maximumFractionDigits: 4 })} {convResult.to}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {loading && <div className="text-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div></div>}
      
      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {!loading && !error && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Kurs Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xl font-bold text-blue-400">
              <DollarSign size={24} />
              <span>Kurs Rupiah (BCA)</span>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-900 text-xs uppercase text-gray-500">
                    <th className="p-4">Mata Uang</th>
                    <th className="p-4">Jual (IDR)</th>
                    <th className="p-4">Beli (IDR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {kurs.length > 0 ? kurs.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-900/50 transition-colors">
                      <td className="p-4 font-bold text-gray-200">{item.currency}</td>
                      <td className="p-4 font-mono text-red-400">{item.jual}</td>
                      <td className="p-4 font-mono text-green-400">{item.beli}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="3" className="p-10 text-center text-gray-500 italic">Data kurs tidak tersedia</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Emas Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xl font-bold text-yellow-500">
              <Coins size={24} />
              <span>Harga Emas Antam</span>
            </div>
            {emas && !emas.error ? (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-900/20 border border-yellow-600/30 p-8 rounded-2xl text-center space-y-2">
                   <div className="text-gray-400 text-sm uppercase font-bold tracking-widest">Harga Dasar (1 gr)</div>
                   <div className="text-5xl font-black text-yellow-500">{emas.hargaUtama}</div>
                   <div className={`flex items-center justify-center space-x-1 text-sm ${emas.perubahan?.includes('-') ? 'text-red-400' : 'text-green-400'}`}>
                      {emas.perubahan?.includes('-') ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
                      <span>{emas.perubahan}</span>
                   </div>
                </div>

                <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden">
                  <div className="p-4 border-b border-gray-800 font-bold bg-gray-900 text-sm">Rincian Harga per Ukuran</div>
                  <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left">
                      <tbody className="divide-y divide-gray-800">
                        {emas.detail?.map((item, idx) => (
                          <tr key={idx} className="hover:bg-gray-900/50 transition-colors">
                            <td className="p-4 text-gray-400">{item.ukuran}</td>
                            <td className="p-4 font-mono text-yellow-500 font-bold text-right">{item.harga}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : emas?.error ? (
              <div className="bg-yellow-900/20 border border-yellow-800/50 p-6 rounded-xl text-yellow-200 text-center">
                <Coins className="mx-auto mb-2 opacity-50" size={32} />
                <p>{emas.error}</p>
              </div>
            ) : (
              <div className="bg-gray-900/20 border border-gray-800 p-10 rounded-xl text-center text-gray-500 italic">
                Data emas tidak tersedia
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
