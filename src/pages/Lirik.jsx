import { useState } from 'react';
import axios from 'axios';
import { Search, Music, ChevronLeft } from 'lucide-react';

export default function Lirik() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    setError(null);
    setResults([]);
    setDetail(null);
    try {
      const { data } = await axios.get(`/api/lirik/search?q=${encodeURIComponent(query)}`);
      if (data.error) throw new Error(data.error);
      setResults(Array.isArray(data) ? data : []);
      if (data.length === 0) setError('Lirik tidak ditemukan.');
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const fetchDetail = async (item) => {
    setDetailLoading(true);
    setError(null);
    try {
      const identifier = item.source === 'lrclib' ? item.id : item.url;
      const { data } = await axios.get(`/api/lirik/detail?url=${encodeURIComponent(identifier)}&source=${item.source}`);
      if (data.error) throw new Error(data.error);
      setDetail(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch lyrics');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
          <Music className="text-pink-500" /> Pencarian Lirik
        </h2>
        <p className="text-gray-400">Temukan lirik lagu favoritmu (Powered by LRCLIB)</p>
      </div>

      {!detail ? (
        <>
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
            <input 
              type="text" 
              placeholder="Ketik judul lagu atau artis..." 
              className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent transition-all shadow-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 bg-pink-600 hover:bg-pink-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {loading ? '...' : <Search />}
            </button>
          </form>

          {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

          {results.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((res, idx) => (
                <button
                  key={idx}
                  onClick={() => fetchDetail(res)}
                  className="bg-gray-950 border border-gray-800 p-4 rounded-xl text-left hover:border-pink-600 transition-colors group flex items-center justify-between"
                >
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-200 group-hover:text-pink-400 transition-colors capitalize">{res.title}</h4>
                    {res.artist && <p className="text-sm text-gray-500">{res.artist} {res.album ? `• ${res.album}` : ''}</p>}
                    <span className="text-[10px] uppercase tracking-widest text-gray-700 font-bold">{res.source}</span>
                  </div>
                  <Music className="text-gray-600 group-hover:text-pink-500" size={18} />
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-gray-900/50">
            <button 
              onClick={() => setDetail(null)}
              className="flex items-center text-gray-400 hover:text-white transition-colors"
            >
              <ChevronLeft size={24} /> Back to results
            </button>
            <span className="text-xs text-gray-500 truncate ml-4">{detail.artist} - {detail.title}</span>
          </div>
          
          <div className="p-8 space-y-8">
            <div className="border-l-4 border-pink-600 pl-6">
              <h3 className="text-3xl font-bold text-gray-100 capitalize">{detail.title}</h3>
              {detail.artist && <p className="text-xl text-gray-400">{detail.artist}</p>}
              {detail.album && <p className="text-sm text-gray-500 mt-1 italic">Album: {detail.album}</p>}
            </div>

            <div className="whitespace-pre-line text-lg leading-relaxed text-gray-300 font-serif">
              {detail.lyrics}
            </div>
            
            {detail.source === 'lrclib' && detail.syncedLyrics && (
               <div className="mt-8 pt-8 border-t border-gray-800">
                  <p className="text-xs text-gray-600 font-mono italic uppercase tracking-tighter">Synchronized Lyrics available in metadata</p>
               </div>
            )}
          </div>
        </div>
      )}

      {detailLoading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-pink-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 animate-pulse">Mengambil lirik...</p>
        </div>
      )}
    </div>
  );
}
