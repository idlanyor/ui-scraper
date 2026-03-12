import { useState } from 'react';
import axios from 'axios';
import { Search, ShieldCheck, AlertCircle, Package } from 'lucide-react';

export default function CekBpom() {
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
      const { data } = await axios.get(`/api/bpom/search?q=${encodeURIComponent(query)}`);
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
            <ShieldCheck className="text-blue-600" size={36} />
            Cek BPOM
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Cek Produk Obat & Makanan Terdaftar.</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="relative flex">
        <div className="relative flex-1">
            <Package className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Nama Produk / Merk / Nomor Registrasi..." 
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-blue-600 transition-all font-medium"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 border-2 border-blue-600"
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
             <div className="text-center p-10 text-[var(--text-secondary)]">Tidak ada produk ditemukan.</div>
           ) : (
             result.data.map((item, idx) => (
               <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 hover:border-blue-600 transition-colors group">
                 <div className="flex flex-col md:flex-row gap-4 justify-between items-start">
                   <div className="space-y-2 flex-1">
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] font-black uppercase bg-blue-100 text-blue-800 px-2 py-1">{item.CLASS || 'PRODUK'}</span>
                        <span className="text-[10px] font-black uppercase bg-[var(--bg-secondary)] text-[var(--text-secondary)] px-2 py-1">{item.PRODUCT_REGISTER}</span>
                      </div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">{item.PRODUCT_NAME}</h3>
                      <div className="text-sm text-[var(--text-secondary)]">
                        <p><span className="font-bold">Merk:</span> {item.PRODUCT_BRANDS}</p>
                        <p><span className="font-bold">Kemasan:</span> {item.PRODUCT_PACKAGE}</p>
                        <p><span className="font-bold">Pendaftar:</span> {item.MANUFACTURER_NAME}</p>
                      </div>
                   </div>
                   <div className="text-right text-xs text-[var(--text-secondary)] space-y-1">
                      <div className={`font-bold ${item.STATUS === 'Berlaku' ? 'text-green-500' : 'text-red-500'}`}>{item.STATUS}</div>
                      <div>Terbit: {item.PRODUCT_DATE}</div>
                      <div>Exp: {item.PRODUCT_EXPIRED}</div>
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
