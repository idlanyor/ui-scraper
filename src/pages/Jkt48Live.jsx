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
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <Radio className="text-red-500 animate-pulse" />
          JKT48 Live Schedule
        </h2>
        <button 
          onClick={() => { setLoading(true); fetchLive(); }}
          className="bg-gray-800 hover:bg-gray-700 text-sm px-4 py-2 rounded-lg transition-colors"
        >
          Refresh
        </button>
      </div>

      {loading && data.live.length === 0 && (
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Checking live status...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-12">
          {/* NOW LIVE SECTION */}
          <section className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2 border-b border-gray-800 pb-2">
              <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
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
                    className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden hover:border-red-500/50 transition-all group flex flex-col"
                  >
                    <div className="aspect-video relative overflow-hidden bg-gray-900">
                      <img 
                        src={live.image || 'https://placehold.co/400x225/111/fff?text=No+Image'} 
                        alt={live.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        {live.platform}
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded flex items-center gap-1.5">
                        <Users size={12} />
                        {live.viewers.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-lg leading-tight group-hover:text-red-400 transition-colors">
                          {live.name}
                        </h4>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                        <span className="flex items-center gap-1 text-xs">
                           Watch Live <ExternalLink size={12} />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="bg-gray-900/50 border border-gray-800 rounded-2xl py-12 text-center">
                <p className="text-gray-500 italic">No members are currently live.</p>
              </div>
            )}
          </section>

          {/* UPCOMING SECTION */}
          <section className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2 border-b border-gray-800 pb-2 text-gray-400">
              <Calendar size={20} />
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
                    className="bg-gray-950 border border-gray-900 rounded-xl p-4 flex items-center gap-4 hover:border-blue-500/50 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-800 shrink-0">
                      <img 
                        src={sched.image || 'https://placehold.co/100x100/111/fff?text=JKT'} 
                        alt={sched.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm truncate group-hover:text-blue-400">{sched.name}</h4>
                      <p className="text-xs text-blue-400 font-medium mt-0.5">{formatDate(sched.time)}</p>
                      <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter">{sched.platform}</p>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="bg-gray-900/50 border border-gray-800 rounded-2xl py-8 text-center">
                <p className="text-gray-500 italic">No upcoming schedules found.</p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
