import { useState } from 'react';
import axios from 'axios';
import { BookOpen, Search } from 'lucide-react';

const COLLECTIONS = [
  { id: 'bukhari', name: 'Shahih Bukhari' },
  { id: 'muslim', name: 'Shahih Muslim' },
  { id: 'abudaud', name: 'Sunan Abu Daud' },
  { id: 'tirmidzi', name: 'Sunan Tirmidzi' },
  { id: 'nasai', name: 'Sunan Nasai' },
  { id: 'ibnumajah', name: 'Sunan Ibnu Majah' },
  { id: 'malik', name: 'Muwatha Malik' },
  { id: 'ahmad', name: 'Musnad Ahmad' },
  { id: 'darimi', name: 'Sunan Darimi' }
];

export default function Hadits() {
  const [collection, setCollection] = useState('bukhari');
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!number) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/hadits/${collection}/${number}`);
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Kumpulan Hadits</h2>
        <p className="text-gray-400">Cari hadits berdasarkan perawi dan nomor</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4 max-w-xl mx-auto bg-gray-950 p-4 rounded-xl border border-gray-800">
        <select 
          className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-600 outline-none appearance-none text-white"
          value={collection} onChange={e => setCollection(e.target.value)}
        >
            {COLLECTIONS.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
            ))}
        </select>
        <input 
          type="number" placeholder="No. Hadits" 
          className="flex-1 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-600 outline-none text-white"
          value={number} onChange={e => setNumber(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 rounded-lg font-bold transition-colors disabled:opacity-50"
        >
          {loading ? '...' : <Search />}
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {result && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-8 space-y-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10">
                <BookOpen size={100} />
           </div>

           <div className="border-b border-gray-800 pb-4">
             <h3 className="text-xl font-bold text-emerald-500">{result.title}</h3>
             <p className="text-gray-500 text-sm mt-1">{result.chapter}</p>
           </div>

           <div className="space-y-6">
              <p className="text-right font-arabic text-2xl leading-loose text-gray-200" dir="rtl">
                  {result.arabic}
              </p>
              <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Terjemahan</h4>
                  <p className="text-gray-300 leading-relaxed italic">
                      "{result.translation}"
                  </p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
