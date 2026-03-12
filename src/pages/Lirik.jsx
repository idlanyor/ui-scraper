import { useState } from 'react';
import axios from 'axios';
import { Search, Music, ChevronLeft, Mic2, Disc } from 'lucide-react';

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
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Music className="text-pink-600" size={36} />
            Lyrics Finder
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Search lyrics from multiple sources (Powered by LRCLIB).</p>
        </div>
      </div>

      {!detail ? (
        <>
          <form onSubmit={handleSearch} className="relative flex">
            <div className="relative flex-1">
                <Mic2 className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
                <input 
                  type="text" 
                  placeholder="Type song title or artist..." 
                  className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-pink-600 transition-all font-medium"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="bg-pink-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 border-2 border-pink-600"
            >
              {loading ? '...' : <Search size={20} />}
            </button>
          </form>

          {error && (
            <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
              {error}
            </div>
          )}

          {results.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((res, idx) => (
                <button
                  key={idx}
                  onClick={() => fetchDetail(res)}
                  className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 text-left hover:border-pink-600 transition-all group flex items-start justify-between gap-4"
                >
                  <div className="flex-1 space-y-1">
                    <h4 className="font-black text-lg text-[var(--text-primary)] group-hover:text-pink-600 transition-colors uppercase tracking-tight">{res.title}</h4>
                    {res.artist && <p className="text-sm font-bold text-[var(--text-secondary)]">{res.artist} {res.album ? `• ${res.album}` : ''}</p>}
                    <span className="inline-block mt-2 text-[10px] uppercase tracking-widest bg-[var(--bg-secondary)] border border-[var(--border-color)] px-2 py-1 text-[var(--text-secondary)] font-black">{res.source}</span>
                  </div>
                  <div className="bg-[var(--bg-secondary)] p-3 border-2 border-[var(--border-color)] group-hover:border-pink-600 group-hover:text-pink-600 transition-all">
                     <Disc size={20} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] animate-in slide-in-from-bottom-4 duration-500 relative overflow-hidden">
          <div className="p-6 border-b-2 border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-secondary)] relative z-10">
            <button 
              onClick={() => setDetail(null)}
              className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-black uppercase tracking-widest text-xs transition-colors"
            >
              <ChevronLeft size={16} /> Back to Search
            </button>
            <span className="text-xs font-bold text-[var(--text-secondary)] truncate ml-4 uppercase tracking-wider">{detail.artist} - {detail.title}</span>
          </div>
          
          <div className="p-8 md:p-12 space-y-10 relative z-10">
            <div className="border-l-4 border-pink-600 pl-8 py-2">
              <h3 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] uppercase tracking-tighter leading-none mb-2">{detail.title}</h3>
              {detail.artist && <p className="text-xl font-bold text-pink-600 uppercase tracking-widest">{detail.artist}</p>}
              {detail.album && <p className="text-sm text-[var(--text-secondary)] mt-2 font-medium italic">Album: {detail.album}</p>}
            </div>

            <div className="whitespace-pre-line text-lg leading-loose text-[var(--text-primary)] font-medium font-serif border-t-2 border-[var(--border-color)] pt-10">
              {detail.lyrics}
            </div>
            
            {detail.source === 'lrclib' && detail.syncedLyrics && (
               <div className="pt-8 border-t-2 border-[var(--border-color)] flex items-center gap-2 text-pink-600">
                  <Mic2 size={16} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">Synced Lyrics Available</p>
               </div>
            )}
          </div>
          
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
             <Music size={400} />
          </div>
        </div>
      )}

      {detailLoading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="w-16 h-16 border-4 border-pink-600 border-t-transparent animate-spin"></div>
          <p className="text-[var(--text-secondary)] font-black uppercase tracking-widest text-xs animate-pulse">Fetching Lyrics Data...</p>
        </div>
      )}
    </div>
  );
}
