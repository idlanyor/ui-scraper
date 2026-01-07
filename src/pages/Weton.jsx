import { useState } from 'react';
import axios from 'axios';
import { Calendar } from 'lucide-react';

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
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Primbon Weton Jawa</h2>
        <p className="text-gray-400">Cek weton, watak, dan ramalan rejeki</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4 max-w-lg mx-auto bg-gray-950 p-4 rounded-xl border border-gray-800">
        <input 
          type="number" placeholder="DD" 
          className="w-20 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-center focus:ring-2 focus:ring-yellow-600 outline-none"
          value={date.d} onChange={e => setDate({...date, d: e.target.value})}
        />
        <select 
          className="flex-1 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-600 outline-none appearance-none"
          value={date.m} onChange={e => setDate({...date, m: e.target.value})}
        >
            <option value="">Bulan</option>
            {['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'].map((m, i) => (
                <option key={i} value={i+1}>{m}</option>
            ))}
        </select>
        <input 
          type="number" placeholder="YYYY" 
          className="w-24 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-center focus:ring-2 focus:ring-yellow-600 outline-none"
          value={date.y} onChange={e => setDate({...date, y: e.target.value})}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 rounded-lg font-bold transition-colors disabled:opacity-50"
        >
          {loading ? '...' : 'Cek'}
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {result && (
        <div className="grid md:grid-cols-2 gap-6">
            {/* Main Info */}
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 space-y-6">
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-800">
                    <Calendar className="text-yellow-500" />
                    <h3 className="text-xl font-bold">{result.tanggal}</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-900 p-4 rounded-lg">
                        <div className="text-xs text-gray-500 uppercase">Watak Hari</div>
                        <div className="font-medium text-yellow-500">{result.watak_hari}</div>
                    </div>
                    <div className="bg-gray-900 p-4 rounded-lg">
                        <div className="text-xs text-gray-500 uppercase">Naga Hari</div>
                        <div className="font-medium text-yellow-500">{result.naga_hari}</div>
                    </div>
                </div>

                <div>
                    <div className="text-xs text-gray-500 uppercase mb-2">Jumlah Neptu</div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                        {Object.entries(result.neptu).map(([k,v]) => (
                            <div key={k} className="bg-gray-900 px-3 py-2 rounded border border-gray-800">
                                <span className="text-gray-400">{k}:</span> <span className="font-bold">{v}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="text-xs text-gray-500 uppercase mb-2">Jam Baik</div>
                    <div className="text-sm bg-gray-900 p-3 rounded border border-gray-800">{result.jam_baik}</div>
                </div>
            </div>

            {/* Detailed Info */}
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 space-y-6">
                <div>
                    <h3 className="text-lg font-bold mb-3 border-l-4 border-yellow-600 pl-3">Watak Kelahiran</h3>
                    <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">{result.watak_kelahiran}</p>
                </div>
                
                <div>
                     <h3 className="text-lg font-bold mb-3 border-l-4 border-green-600 pl-3">Nasib & Rejeki</h3>
                     <div className="h-64 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                        {result.nasib_rejeki.map((item, idx) => (
                            <div key={idx} className="flex gap-4 text-sm border-b border-gray-900 pb-2">
                                <span className="text-green-500 font-bold w-16 shrink-0">Usia {item.usia}</span>
                                <span className="text-gray-400">{item.ramalan}</span>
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
