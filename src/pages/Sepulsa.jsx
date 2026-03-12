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
    <div className="max-w-5xl mx-auto space-y-10 pb-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Zap className="text-amber-500" size={36} />
            PLN Utility
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Real-time electricity billing and token inquiry.</p>
        </div>
        
        <div className="flex bg-[var(--bg-primary)] p-1 border-2 border-[var(--border-color)]">
          <button 
            onClick={() => { setType('prepaid'); setResult(null); setError(null); }}
            className={`flex items-center gap-2 px-6 py-2 font-black uppercase tracking-widest text-[10px] transition-all ${type === 'prepaid' ? 'bg-amber-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            <CreditCard size={14} />
            <span>Prepaid Token</span>
          </button>
          <button 
            onClick={() => { setType('postpaid'); setResult(null); setError(null); }}
            className={`flex items-center gap-2 px-6 py-2 font-black uppercase tracking-widest text-[10px] transition-all ${type === 'postpaid' ? 'bg-blue-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            <Receipt size={14} />
            <span>Postpaid Bill</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-1 gap-10">
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8">
          <form onSubmit={handleInquiry} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-[0.2em] flex items-center gap-2">
                  Customer ID / Meter No
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="32014767464"
                    value={idPelanggan}
                    onChange={(e) => setIdPelanggan(e.target.value)}
                    className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 pl-12 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all font-mono font-bold"
                  />
                  <Search className="absolute left-4 top-4 text-[var(--text-secondary)]" size={18} />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-[0.2em] flex items-center gap-2">
                  Mobile Number {type === 'postpaid' && <span className="text-[8px] opacity-50">(optional)</span>}
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="08123456789"
                    value={phoneNo}
                    onChange={(e) => setPhoneNo(e.target.value)}
                    className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 pl-12 text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all font-mono font-bold"
                  />
                  <Phone className="absolute left-4 top-4 text-[var(--text-secondary)]" size={18} />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-5 font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center space-x-3 active:scale-[0.99] disabled:opacity-50 ${type === 'prepaid' ? 'bg-amber-600' : 'bg-blue-600'} text-white`}
            >
              {loading ? (
                <>
                  <RefreshCw size={20} className="animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Search size={20} />
                  <span>Inquiry Sequence</span>
                </>
              )}
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-5 font-bold text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="border-4 border-[var(--border-color)] bg-[var(--bg-primary)] overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className={`p-8 border-b-4 border-[var(--border-color)] flex items-center justify-between ${type === 'prepaid' ? 'bg-amber-600/5' : 'bg-blue-600/5'}`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 border-2 border-[var(--border-color)] ${type === 'prepaid' ? 'bg-amber-600 text-white' : 'bg-blue-600 text-white'}`}>
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-[var(--text-primary)]">Customer Data</h3>
                  <p className={`text-[10px] font-black uppercase tracking-[0.3em] mt-1 ${type === 'prepaid' ? 'text-amber-600' : 'text-blue-600'}`}>
                    Verified Transaction
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[var(--bg-secondary)] p-5 border-2 border-[var(--border-color)]">
                  <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest mb-1">Customer Name</div>
                  <div className="text-xl font-bold text-[var(--text-primary)] uppercase">{result["Nama Pelanggan"]}</div>
                </div>
                
                <div className="bg-[var(--bg-secondary)] p-5 border-2 border-[var(--border-color)]">
                  <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest mb-1">Tariff / Power</div>
                  <div className="text-xl font-bold text-[var(--text-primary)]">{result["Tarif / Daya"] || result["Tarif/Daya"]}</div>
                </div>
              </div>

              <div className="bg-[var(--bg-secondary)] p-5 border-2 border-[var(--border-color)]">
                <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest mb-1">Account ID</div>
                <div className="text-3xl font-mono font-black text-[var(--text-primary)] tracking-[0.1em]">
                  {result["ID Pelanggan"] || result["Nomor ID Pelanggan"]}
                </div>
              </div>

              {type === 'postpaid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="bg-blue-600/5 p-5 border-2 border-blue-600/20">
                    <div className="text-[10px] font-black uppercase text-blue-600 tracking-widest mb-1">Billing Period</div>
                    <div className="text-xl font-bold text-[var(--text-primary)]">{result["Periode"]}</div>
                  </div>
                  <div className="bg-blue-600/5 p-5 border-2 border-blue-600/20">
                    <div className="text-[10px] font-black uppercase text-blue-600 tracking-widest mb-1">Meter Stand</div>
                    <div className="text-xl font-black text-[var(--text-primary)] font-mono">{result["Stand Meter"]}</div>
                  </div>
                </div>
              )}

              <div className={`p-8 border-4 ${type === 'prepaid' ? 'bg-amber-600/10 border-amber-600' : 'bg-emerald-600/10 border-emerald-600'}`}>
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div>
                    <span className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-[0.2em] block mb-1">Total Amount Due</span>
                    <span className={`text-4xl font-black ${type === 'prepaid' ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {result["Token PLN"] || result["Jumlah Tagihan"]}
                    </span>
                  </div>
                  <div className="text-right md:text-right border-t-2 md:border-t-0 md:border-l-2 border-[var(--border-color)] pt-4 md:pt-0 md:pl-8">
                    <span className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest block mb-1">Admin Fee</span>
                    <span className="text-lg font-bold text-[var(--text-primary)]">{result["Biaya Admin"]}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-[var(--bg-secondary)] text-center">
                <p className="text-[8px] font-black uppercase text-[var(--text-secondary)] tracking-[0.4em]">Integrated Utility Service Node - Sepulsa API</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
