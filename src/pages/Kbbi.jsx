import { useState } from 'react';
import axios from 'axios';
import { Search, Book } from 'lucide-react';

export default function Kbbi() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!word) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/kbbi/${word}`);
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">KBBI Daring</h2>
        <p className="text-gray-400">Kamus Besar Bahasa Indonesia</p>
      </div>

      <form onSubmit={handleSearch} className="relative">
        <input 
          type="text" 
          placeholder="Cari kata..." 
          className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all shadow-lg"
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          {loading ? '...' : <Search />}
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {result && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-8 space-y-6">
           <div className="flex items-center space-x-3 border-b border-gray-800 pb-4">
             <Book className="text-emerald-500" size={32} />
             <h3 className="text-3xl font-serif font-bold capitalize">{result.word}</h3>
           </div>

           <div className="space-y-4">
             {result.meanings.map((m, idx) => (
               <div key={idx} className="flex gap-4">
                  <span className="text-emerald-500 font-bold select-none">{idx + 1}.</span>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-1">
                      {m.class.split(', ').map((c, i) => (
                        <span key={i} className="text-xs bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded">{c}</span>
                      ))}
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{m.label}</span>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{m.definition}</p>
                  </div>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}
