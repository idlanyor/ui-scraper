import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Calendar, Newspaper } from 'lucide-react';

export default function Jkt48News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const { data } = await axios.get('/api/jkt48/news');
      if (Array.isArray(data)) {
        setNews(data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getLabelColor = (label) => {
    if (label.includes('Theater')) return 'border-red-500 text-red-500';
    if (label.includes('Event')) return 'border-purple-500 text-purple-500';
    if (label.includes('Goods')) return 'border-emerald-500 text-emerald-500';
    if (label.includes('Birthday')) return 'border-pink-500 text-pink-500';
    return 'border-[var(--text-secondary)] text-[var(--text-secondary)]';
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Newspaper className="text-red-600" size={36} />
            Official News
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Latest updates from JKT48.com.</p>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
          <p className="font-black uppercase tracking-widest text-xs">Fetching Updates</p>
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-4">
          {news.map((item, idx) => (
            <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 hover:border-red-600 transition-all flex flex-col md:flex-row md:items-start justify-between gap-6 group">
              <div className="space-y-3 flex-1">
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-[10px] font-black uppercase tracking-widest border-2 ${getLabelColor(item.label)}`}>
                    {item.label}
                  </span>
                  <div className="flex items-center text-[var(--text-secondary)] text-[10px] font-bold uppercase tracking-wider">
                    <Calendar size={12} className="mr-2" />
                    {item.date}
                  </div>
                </div>
                <h3 className="font-bold text-lg md:text-xl text-[var(--text-primary)] leading-tight group-hover:text-red-600 transition-colors uppercase tracking-tight">
                  <a href={`https://jkt48.com${item.url}`} target="_blank" rel="noreferrer" className="hover:underline decoration-red-600 decoration-2 underline-offset-4">
                    {item.title}
                  </a>
                </h3>
              </div>
              <a 
                href={`https://jkt48.com${item.url}`} 
                target="_blank" 
                rel="noreferrer"
                className="self-start md:self-center bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all"
              >
                <ExternalLink size={20} />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
