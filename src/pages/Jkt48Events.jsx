import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Calendar, Ticket, CalendarDays, Tag } from 'lucide-react';

export default function Jkt48Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await axios.get('/api/jkt48/events');
      if (Array.isArray(data)) {
        setEvents(data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getLabelColor = (type) => {
    const t = type.toLowerCase();
    if (t.includes('theater')) return 'bg-red-500/10 text-red-500 border-red-500';
    if (t.includes('event')) return 'bg-purple-500/10 text-purple-500 border-purple-500';
    if (t.includes('birthday')) return 'bg-pink-500/10 text-pink-500 border-pink-500';
    if (t.includes('handshake')) return 'bg-orange-500/10 text-orange-500 border-orange-500';
    return 'bg-blue-500/10 text-blue-500 border-blue-500';
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <CalendarDays className="text-red-600" size={36} />
            Event Calendar
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Official JKT48 Schedule & Events.</p>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
          <p className="font-black uppercase tracking-widest text-xs">Fetching Events</p>
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {!loading && !error && events.length === 0 && (
         <div className="text-center py-20 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] border-dashed">
            <p className="text-[var(--text-secondary)] font-bold uppercase tracking-wider">No events found</p>
         </div>
      )}

      {!loading && !error && events.length > 0 && (
        <div className="space-y-4">
          {events.map((item, idx) => (
            <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 hover:border-red-600 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
              <div className="flex-1 space-y-3">
                 <div className="flex items-center gap-3 text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider flex-wrap">
                    <span className={`px-2 py-1 text-[10px] font-black uppercase tracking-widest border ${getLabelColor(item.type)} rounded-sm`}>
                        {item.type}
                    </span>
                    <span className="flex items-center gap-2">
                        <Calendar size={14} className="text-red-500" />
                        {item.date}
                    </span>
                 </div>
                 
                <h3 className="font-black text-xl text-[var(--text-primary)] tracking-tight group-hover:text-red-600 transition-colors uppercase leading-tight">
                    {item.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-3">
                  {item.url && (
                    <a 
                        href={item.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] text-[var(--text-secondary)] px-4 py-2 font-bold uppercase tracking-widest text-xs hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all"
                    >
                        Detail <ExternalLink size={14} />
                    </a>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
