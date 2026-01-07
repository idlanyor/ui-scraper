import { useState } from 'react';
import axios from 'axios';
import { Lightbulb, Zap, User, Phone, Search, RefreshCw, AlertCircle, CheckCircle2, CreditCard, Receipt } from 'lucide-react';

export default function Sepulsa() {
  const [type, setType] = useState('prepaid'); // 'prepaid' or 'postpaid'
  const [idPelanggan, setIdPelanggan] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInquiry = async (e) => {
    if (e) e.preventDefault();
    if (!idPelanggan) {
      setError('ID Pelanggan harus diisi');
      return;
    }
    
    // Phone is only strictly required for prepaid tokens usually
    if (type === 'prepaid' && !phoneNo) {
      setError('Nomor HP harus diisi untuk Token Listrik');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data } = await axios.post('/api/sepulsa/pln', { idPelanggan, phoneNo, type });
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Gagal melakukan inquiry. Pastikan ID Pelanggan benar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center justify-center md:justify-start gap-3">
            <Zap className="text-yellow-400 fill-yellow-400" size={32} />
            <span>Layanan Listrik PLN</span>
          </h2>
          <p className="text-gray-400 mt-2">Cek informasi Token & Tagihan Listrik secara realtime</p>
        </div>
        
        {/* Type Toggle */}
        <div className="flex bg-gray-950 p-1 rounded-xl border border-gray-800">
          <button 
            onClick={() => { setType('prepaid'); setResult(null); setError(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${type === 'prepaid' ? 'bg-yellow-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <CreditCard size={18} />
            <span className="text-sm font-bold">Token</span>
          </button>
          <button 
            onClick={() => { setType('postpaid'); setResult(null); setError(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${type === 'postpaid' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Receipt size={18} />
            <span className="text-sm font-bold">Tagihan</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-1 gap-8">
        {/* Input Form */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 shadow-xl">
          <form onSubmit={handleInquiry} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase font-bold tracking-wider flex items-center gap-2">
                  <Lightbulb size={14} className="text-yellow-500" />
                  ID Pelanggan / No. Meter
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Contoh: 32014767464"
                    value={idPelanggan}
                    onChange={(e) => setIdPelanggan(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-700 rounded-xl p-3.5 pl-10 text-white focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500/50 focus:outline-none transition-all font-mono"
                  />
                  <Search className="absolute left-3 top-4 text-gray-500" size={18} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase font-bold tracking-wider flex items-center gap-2">
                  <Phone size={14} className="text-blue-500" />
                  Nomor Handphone {type === 'postpaid' && <span className="text-[10px] lowercase font-normal">(opsional)</span>}
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Contoh: 08123456789"
                    value={phoneNo}
                    onChange={(e) => setPhoneNo(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-700 rounded-xl p-3.5 pl-10 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 focus:outline-none transition-all font-mono"
                  />
                  <Phone className="absolute left-3 top-4 text-gray-500" size={18} />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full ${type === 'prepaid' ? 'bg-yellow-600 hover:bg-yellow-500' : 'bg-blue-600 hover:bg-blue-500'} disabled:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2 text-lg active:scale-[0.98]`}
            >
              {loading ? (
                <>
                  <RefreshCw size={24} className="animate-spin" />
                  <span>Sedang Mengecek...</span>
                </>
              ) : (
                <>
                  <Search size={24} />
                  <span>Cek {type === 'prepaid' ? 'Token' : 'Tagihan'}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-950/40 border border-red-900/50 p-4 rounded-xl flex items-center gap-3 text-red-200 animate-in fade-in zoom-in-95 duration-300">
            <AlertCircle className="shrink-0 text-red-500" size={24} />
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`bg-gradient-to-r ${type === 'prepaid' ? 'from-yellow-600/20' : 'from-blue-600/20'} to-transparent p-6 border-b border-gray-800`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`${type === 'prepaid' ? 'bg-yellow-500' : 'bg-blue-500'} p-2 rounded-lg`}>
                    <CheckCircle2 className="text-gray-950" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Data Pelanggan</h3>
                    <p className={`text-xs ${type === 'prepaid' ? 'text-yellow-500' : 'text-blue-500'} font-bold uppercase tracking-widest`}>
                      {type === 'prepaid' ? 'Listrik Prabayar' : 'Listrik Pascabayar'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800 space-y-1">
                  <div className="text-xs text-gray-500 uppercase font-bold flex items-center gap-2">
                    <User size={12} /> Nama Pelanggan
                  </div>
                  <div className="text-lg font-bold text-white uppercase">{result["Nama Pelanggan"]}</div>
                </div>
                
                <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800 space-y-1">
                  <div className="text-xs text-gray-500 uppercase font-bold flex items-center gap-2">
                    <Zap size={12} /> Tarif / Daya
                  </div>
                  <div className="text-lg font-bold text-white">{result["Tarif / Daya"] || result["Tarif/Daya"]}</div>
                </div>
              </div>

              <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800 space-y-1">
                <div className="text-xs text-gray-500 uppercase font-bold">ID Pelanggan</div>
                <div className="text-2xl font-mono font-black text-white tracking-wider">
                  {result["ID Pelanggan"] || result["Nomor ID Pelanggan"]}
                </div>
              </div>

              {/* Postpaid Specific Details */}
              {type === 'postpaid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="bg-blue-900/10 p-4 rounded-xl border border-blue-900/30 space-y-1">
                    <div className="text-xs text-blue-400 uppercase font-bold">Periode</div>
                    <div className="text-lg font-bold text-white">{result["Periode"]}</div>
                  </div>
                  <div className="bg-blue-900/10 p-4 rounded-xl border border-blue-900/30 space-y-1">
                    <div className="text-xs text-blue-400 uppercase font-bold">Stand Meter</div>
                    <div className="text-lg font-bold text-white font-mono">{result["Stand Meter"]}</div>
                  </div>
                </div>
              )}

              {/* Financial Summary */}
              <div className={`p-6 rounded-2xl border ${type === 'prepaid' ? 'bg-yellow-900/10 border-yellow-800/30' : 'bg-green-900/10 border-green-800/30'}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400 font-medium">{type === 'prepaid' ? 'Estimasi Harga Token (20k)' : 'Jumlah Tagihan'}</span>
                  <span className={`text-2xl font-black ${type === 'prepaid' ? 'text-yellow-500' : 'text-green-500'}`}>
                    {result["Token PLN"] || result["Jumlah Tagihan"]}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Biaya Admin</span>
                  <span className="text-gray-300">{result["Biaya Admin"]}</span>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 bg-gray-900/80 border-t border-gray-800 text-center">
                <p className="text-xs text-gray-500 italic">Informasi ini bersifat referensi. Transaksi resmi dilakukan melalui aplikasi Sepulsa.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}