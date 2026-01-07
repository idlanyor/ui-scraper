import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Calendar } from 'lucide-react';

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
    if (label.includes('Theater')) return 'bg-red-500/20 text-red-300 border-red-500/30';
    if (label.includes('Event')) return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
    if (label.includes('Goods')) return 'bg-green-500/20 text-green-300 border-green-500/30';
    if (label.includes('Birthday')) return 'bg-pink-500/20 text-pink-300 border-pink-500/30';
    return 'bg-gray-700 text-gray-300 border-gray-600';
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">JKT48 News</h2>

      {loading && <div className="text-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div><p className="mt-4 text-gray-400">Loading news...</p></div>}
      
      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg">{error}</div>}

      {!loading && !error && (
        <div className="space-y-4">
          {news.map((item, idx) => (
            <div key={idx} className="bg-gray-950 border border-gray-800 p-5 rounded-xl hover:border-gray-600 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getLabelColor(item.label)}`}>
                    {item.label}
                  </span>
                  <div className="flex items-center text-gray-500 text-xs">
                    <Calendar size={12} className="mr-1" />
                    {item.date}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-gray-100 hover:text-blue-400 transition-colors">
                  <a href={`https://jkt48.com${item.url}`} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                </h3>
              </div>
              <a 
                href={`https://jkt48.com${item.url}`} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 bg-gray-900 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors self-start md:self-center"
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
