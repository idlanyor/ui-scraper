import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Search, Play, Clock, Star, ExternalLink, X, Film, ChevronLeft, ChevronRight } from 'lucide-react';

export default function NontonFilm() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [streamUrl, setStreamUrl] = useState(null);
  const [streamLoading, setStreamLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const scrollContainerRef = useRef(null);

  useEffect(() => {
    fetchMovies();
  }, [page, searchQuery]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/nontonfilm?q=${encodeURIComponent(searchQuery)}&page=${page}`);
      if (data.status) {
        setMovies(data.data);
        setHasMore(data.hasMore);
      } else {
        throw new Error(data.message || 'Failed to fetch movies');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(query);
  };

  const openPlayer = async (movie) => {
    setSelectedMovie(movie);
    setStreamLoading(true);
    setStreamUrl(null);
    try {
      const idOrUrl = movie.id || movie.link;
      const { data } = await axios.get(`/api/nontonfilm/stream?id=${encodeURIComponent(idOrUrl)}`);
      if (data.status) {
        setStreamUrl(data.data.iframeUrl);
      } else {
        throw new Error(data.message || 'Failed to get stream URL');
      }
    } catch (err) {
      console.error(err);
      alert('Gagal mengambil link streaming');
    } finally {
      setStreamLoading(false);
    }
  };

  const closePlayer = () => {
    setSelectedMovie(null);
    setStreamUrl(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Film className="text-red-600" size={36} />
            Nonton Film
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Streaming film online terlengkap gratis.</p>
        </div>

        <form onSubmit={handleSearch} className="relative group w-full md:w-96">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul film..."
            className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-4 pr-12 font-bold focus:outline-none focus:border-red-600 transition-all uppercase tracking-tight text-sm"
          />
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-focus-within:text-red-600 transition-colors">
            <Search size={20} />
          </button>
        </form>
      </div>

      {loading && movies.length === 0 && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
          <p className="font-black uppercase tracking-widest text-xs text-[var(--text-secondary)]">Memuat Film</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="group relative bg-[var(--bg-primary)] border-2 border-[var(--border-color)] overflow-hidden hover:border-red-600 transition-all cursor-pointer"
            onClick={() => openPlayer(movie)}
          >
            <div className="aspect-[2/3] relative overflow-hidden">
              <img 
                src={movie.poster} 
                alt={movie.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-red-600 p-4 rounded-full text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Play size={24} fill="currentColor" />
                </div>
              </div>
              
              {movie.quality && (
                <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 uppercase tracking-widest shadow-lg">
                  {movie.quality}
                </div>
              )}
              
              {movie.rating && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 flex items-center gap-1 shadow-lg">
                  <Star size={10} fill="black" />
                  {movie.rating}
                </div>
              )}

              {movie.duration && (
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 flex items-center gap-1">
                  <Clock size={10} />
                  {movie.duration}
                </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="font-bold text-sm uppercase tracking-tight text-[var(--text-primary)] line-clamp-2 group-hover:text-red-600 transition-colors">
                {movie.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {!loading && movies.length === 0 && (
        <div className="text-center py-20 text-[var(--text-secondary)]">
          <Film size={48} className="mx-auto mb-4 opacity-20" />
          <p className="font-bold uppercase tracking-widest text-xs">Film tidak ditemukan</p>
        </div>
      )}

      {/* Pagination */}
      {(hasMore || page > 1) && (
        <div className="flex justify-center items-center gap-4 mt-10">
          <button 
            disabled={page === 1}
            onClick={() => {
                setPage(p => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] disabled:opacity-30 hover:border-red-600 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <span className="font-black text-xl text-[var(--text-primary)] w-12 text-center">{page}</span>
          <button 
            disabled={!hasMore}
            onClick={() => {
                setPage(p => p + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] disabled:opacity-30 hover:border-red-600 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* Player Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 animate-in fade-in zoom-in duration-300">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={closePlayer} />
          
          <div className="relative w-full max-w-5xl bg-[var(--bg-primary)] border-4 border-[var(--border-color)] shadow-2xl flex flex-col">
            <div className="p-4 border-b-2 border-[var(--border-color)] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="hidden md:block w-12 h-16 bg-zinc-800 border border-[var(--border-color)] overflow-hidden">
                  <img src={selectedMovie.poster} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-black text-lg md:text-xl text-[var(--text-primary)] uppercase tracking-tighter leading-none">
                    {selectedMovie.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    {selectedMovie.rating && (
                      <span className="flex items-center gap-1 text-xs font-bold text-yellow-500">
                        <Star size={12} fill="currentColor" />
                        {selectedMovie.rating}
                      </span>
                    )}
                    {selectedMovie.duration && (
                      <span className="flex items-center gap-1 text-xs font-bold text-[var(--text-secondary)] uppercase">
                        <Clock size={12} />
                        {selectedMovie.duration}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button 
                onClick={closePlayer}
                className="p-2 hover:bg-red-600 hover:text-white transition-colors text-[var(--text-secondary)]"
              >
                <X size={24} />
              </button>
            </div>

            <div className="aspect-video bg-black relative">
              {streamLoading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
                  <p className="font-black uppercase tracking-widest text-xs text-zinc-500">Menyiapkan Player</p>
                </div>
              ) : streamUrl ? (
                <iframe 
                  src={streamUrl} 
                  className="w-full h-full" 
                  allowFullScreen 
                  frameBorder="0"
                  scrolling="no"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-zinc-500">
                  <Play size={48} className="opacity-20" />
                  <p className="font-bold uppercase tracking-widest text-xs">Gagal memuat stream</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-[var(--bg-secondary)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Source:</span>
                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 uppercase tracking-widest">NontonFilm.web.id</span>
              </div>
              <a 
                href={selectedMovie.link} 
                target="_blank" 
                rel="noreferrer"
                className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] hover:text-red-600 flex items-center gap-2 transition-colors"
              >
                Lihat di Website <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
