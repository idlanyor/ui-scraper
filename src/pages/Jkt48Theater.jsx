import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Calendar, Ticket, Clock, MapPin } from 'lucide-react';

export default function Jkt48Theater() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const { data } = await axios.get('/api/jkt48/theater');
      if (Array.isArray(data)) {
        setSchedules(data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Ticket className="text-red-600" size={36} />
            Theater Schedule
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Official JKT48 Theater Shows.</p>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
          <p className="font-black uppercase tracking-widest text-xs">Fetching Schedules</p>
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {!loading && !error && schedules.length === 0 && (
         <div className="text-center py-20 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] border-dashed">
            <p className="text-[var(--text-secondary)] font-bold uppercase tracking-wider">No schedules found</p>
         </div>
      )}

      {!loading && !error && schedules.length > 0 && (
        <div className="space-y-4">
          {schedules.map((item, idx) => (
            <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 hover:border-red-600 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
              <div className="flex-1 space-y-2">
                 <div className="flex items-center gap-4 text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                    <span className="flex items-center gap-2">
                        <Calendar size={14} className="text-red-500" />
                        {item.date}
                    </span>
                    <span className="flex items-center gap-2">
                        <Clock size={14} className="text-red-500" />
                        {item.time} WIB
                    </span>
                 </div>
                 
                <h3 className="font-black text-2xl text-[var(--text-primary)] tracking-tight group-hover:text-red-600 transition-colors uppercase">
                    {item.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-3">
                  {item.url && (
                    <a 
                        href={item.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-red-700 transition-colors"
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
