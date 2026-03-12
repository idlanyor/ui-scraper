import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Users, Calendar, Radio } from 'lucide-react';

export default function Jkt48Live() {
  const [data, setData] = useState({ live: [], upcoming: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLive();
    const interval = setInterval(fetchLive, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const fetchLive = async () => {
    try {
      const { data } = await axios.get('/api/jkt48/live');
      setData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'TBA';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr;
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date);
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Radio className="text-red-600 animate-pulse" size={36} />
            JKT48 Live
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Real-time Showroom & IDN Live monitor.</p>
        </div>
        <button 
          onClick={() => { setLoading(true); fetchLive(); }}
          className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] hover:border-red-600 hover:text-red-600 px-6 py-3 font-black uppercase tracking-widest text-[10px] transition-all"
        >
          Refresh
        </button>
      </div>

      {loading && data.live.length === 0 && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
          <p className="font-black uppercase tracking-widest text-xs">Scanning Frequencies</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-12">
          {/* NOW LIVE SECTION */}
          <section className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text-primary)] flex items-center gap-3 border-b-2 border-[var(--border-color)] pb-4">
              <span className="w-4 h-4 bg-red-600 animate-pulse border-2 border-[var(--bg-primary)] ring-2 ring-red-600"></span>
              On Live Now
            </h3>
            
            {data.live.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.live.map((live, idx) => (
                  <a 
                    key={idx}
                    href={live.url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] group hover:border-red-600 transition-all flex flex-col shadow-sm"
                  >
                    <div className="aspect-video relative overflow-hidden bg-[var(--bg-secondary)] border-b-2 border-[var(--border-color)]">
                      <img 
                        src={live.image || 'https://placehold.co/400x225/111/fff?text=No+Image'} 
                        alt={live.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute top-0 left-0 bg-red-600 text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                        {live.platform}
                      </div>
                      <div className="absolute bottom-0 right-0 bg-black/80 text-white text-[10px] font-bold px-3 py-1 flex items-center gap-1.5 uppercase tracking-wider">
                        <Users size={12} />
                        {live.viewers.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-black text-xl uppercase tracking-tight leading-none group-hover:text-red-600 transition-colors">
                          {live.name}
                        </h4>
                      </div>
                      <div className="pt-4 border-t-2 border-[var(--border-color)] flex items-center justify-between">
                        <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                           Watch Stream <ExternalLink size={12} />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] py-12 text-center">
                <p className="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-xs">No members are currently live.</p>
              </div>
            )}
          </section>

          {/* UPCOMING SECTION */}
          <section className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text-primary)] flex items-center gap-3 border-b-2 border-[var(--border-color)] pb-4">
              <Calendar size={24} className="text-[var(--text-secondary)]" />
              Upcoming Schedules
            </h3>
            
            {data.upcoming.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.upcoming.map((sched, idx) => (
                  <a 
                    key={idx} 
                    href={sched.url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-4 flex items-center gap-4 hover:border-[var(--accent-color)] transition-colors group"
                  >
                    <div className="w-12 h-12 border-2 border-[var(--border-color)] shrink-0 overflow-hidden">
                      <img 
                        src={sched.image || 'https://placehold.co/100x100/111/fff?text=JKT'} 
                        alt={sched.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-black text-xs uppercase tracking-tight truncate group-hover:text-[var(--accent-color)]">{sched.name}</h4>
                      <p className="text-[10px] text-[var(--accent-color)] font-bold mt-0.5 uppercase tracking-wider">{formatDate(sched.time)}</p>
                      <p className="text-[8px] text-[var(--text-secondary)] mt-1 uppercase tracking-widest font-black">{sched.platform}</p>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] py-12 text-center">
                <p className="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-xs">No upcoming schedules found.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
