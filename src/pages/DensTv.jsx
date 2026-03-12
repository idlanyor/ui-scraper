import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Tv, Search, Play, ExternalLink } from 'lucide-react';

export default function DensTv() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchChannels();
  }, []);

  const fetchChannels = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/denstv/live');
      if (data.status) {
        setChannels(data.data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', ...new Set(channels.map(ch => ch.category))];

  const filteredChannels = channels.filter(ch => {
    const matchesSearch = ch.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || ch.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Tv className="text-teal-500" size={36} />
            Dens.TV
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Live streaming channels from Dens.TV.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-focus-within:text-teal-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search channels..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] focus:border-teal-500 outline-none pl-10 pr-4 py-2.5 w-full sm:w-64 font-bold text-sm transition-all"
            />
          </div>
          <button 
            onClick={fetchChannels}
            className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] hover:border-teal-500 hover:text-teal-500 px-6 py-2.5 font-black uppercase tracking-widest text-[10px] transition-all whitespace-nowrap"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest border-2 transition-all whitespace-nowrap ${
              selectedCategory === cat 
              ? 'bg-teal-600 border-teal-600 text-white' 
              : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-primary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent animate-spin" />
          <p className="font-black uppercase tracking-widest text-xs">Loading Channels...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredChannels.length > 0 ? (
            filteredChannels.map((ch) => (
              <div 
                key={ch.id}
                className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] group hover:border-teal-500 transition-all flex flex-col overflow-hidden relative"
              >
                <div className="aspect-video relative bg-[var(--bg-secondary)] overflow-hidden">
                  <img 
                    src={ch.image || 'https://placehold.co/400x225/111/fff?text=No+Image'} 
                    alt={ch.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <Link 
                       to={`/denstv-live/watch/${ch.id}`}
                       className="bg-teal-600 text-white p-3 rounded-full hover:scale-110 transition-transform shadow-xl"
                     >
                       <Play size={24} fill="white" />
                     </Link>
                  </div>
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h4 className="font-black text-xs uppercase tracking-tight line-clamp-1 group-hover:text-teal-500 transition-colors">
                      {ch.name}
                    </h4>
                    <p className="text-[8px] text-[var(--text-secondary)] font-bold uppercase tracking-widest">
                      {ch.category}
                    </p>
                  </div>
                </div>
                
                <Link 
                   to={`/denstv-live/watch/${ch.id}`}
                   className="absolute bottom-2 right-2 text-[var(--text-secondary)] hover:text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity"
                   title="Watch Stream"
                >
                  <ExternalLink size={12} />
                </Link>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] py-12 text-center">
              <p className="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-xs">No channels found matching your criteria.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
