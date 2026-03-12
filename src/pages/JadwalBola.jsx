import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Calendar, Clock, MapPin, Search, Loader2 } from 'lucide-react';

export default function JadwalBola() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get('/api/entertainment/jadwalbola');
      if (data.status && Array.isArray(data.data)) {
        setSchedule(data.data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredSchedule = schedule.filter(item => 
    item.match.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.competition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.date.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <Trophy className="text-yellow-500" size={36} />
             Football Schedule
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Live football match schedules on TV.</p>
        </div>
        
        <div className="w-full md:w-80 relative">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
                <input 
                    type="text"
                    className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] py-3 pl-11 pr-4 font-bold text-[var(--text-primary)] focus:outline-none focus:border-yellow-500 transition-colors"
                    placeholder="Search match or league..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
          <span className="font-black uppercase tracking-widest text-xs">Loading Schedule</span>
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold animate-shake">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-4">
          {filteredSchedule.length > 0 ? (
            <div className="overflow-hidden border-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-[10px] font-black uppercase tracking-widest border-b-2 border-[var(--border-color)]">
                      <th className="p-4 whitespace-nowrap"><Calendar size={14} className="inline mr-2" /> Date</th>
                      <th className="p-4 whitespace-nowrap"><Clock size={14} className="inline mr-2" /> Time (WIB)</th>
                      <th className="p-4 whitespace-nowrap">Match</th>
                      <th className="p-4 whitespace-nowrap">Competition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {filteredSchedule.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[var(--bg-secondary)] transition-colors group">
                        <td className="p-4 font-bold text-[var(--text-primary)] whitespace-nowrap text-sm">{item.date}</td>
                        <td className="p-4 font-mono font-black text-yellow-500 whitespace-nowrap">{item.time}</td>
                        <td className="p-4 font-black text-[var(--text-primary)] group-hover:text-yellow-500 transition-colors">{item.match}</td>
                        <td className="p-4">
                          <span className="inline-block px-2 py-1 bg-yellow-500/10 text-yellow-600 text-[10px] font-black uppercase tracking-tighter rounded border border-yellow-500/20">
                            {item.competition}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-[var(--bg-primary)] border-2 border-dashed border-[var(--border-color)]">
                <Trophy className="mx-auto text-[var(--border-color)] mb-4" size={48} />
                <p className="font-black uppercase tracking-widest text-[var(--text-secondary)] text-sm">No match found</p>
                <button 
                    onClick={() => setSearchTerm('')}
                    className="mt-4 text-yellow-500 font-bold text-xs uppercase hover:underline"
                >
                    Clear Search
                </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
