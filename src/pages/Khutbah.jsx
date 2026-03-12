import { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, ExternalLink, Filter, X, Calendar, Share2 } from 'lucide-react';

export default function Khutbah() {
  const [khutbahs, setKhutbahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  
  // Detail View State
  const [selectedSermon, setSelectedSermon] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    fetchKhutbahs();
  }, []);

  const fetchKhutbahs = async () => {
    try {
      const { data } = await axios.get('/api/khutbah');
      if (Array.isArray(data)) {
        setKhutbahs(data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReadSermon = async (url) => {
    setDetailLoading(true);
    try {
        const { data } = await axios.post('/api/khutbah/detail', { url });
        setSelectedSermon(data);
    } catch (err) {
        console.error("Failed to fetch detail:", err);
        alert("Failed to load sermon content.");
    } finally {
        setDetailLoading(false);
    }
  };

  const closeDetail = () => {
      setSelectedSermon(null);
  };

  const categories = ['All', ...new Set(khutbahs.map(k => k.category))];
  
  const filteredKhutbahs = filter === 'All' 
    ? khutbahs 
    : khutbahs.filter(k => k.category === filter);

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20 relative">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <BookOpen className="text-emerald-600" size={36} />
             Khutbah Archive
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Collection of Friday & Eid Sermons.</p>
        </div>
        
        <div className="flex items-center space-x-0 w-full md:w-auto bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
            <div className="bg-[var(--bg-secondary)] px-4 py-3 border-r-2 border-[var(--border-color)]">
                <Filter className="text-[var(--text-secondary)]" size={20} />
            </div>
            <select 
              className="bg-[var(--bg-primary)] text-[var(--text-primary)] font-bold px-4 py-3 focus:outline-none cursor-pointer flex-1 md:w-48 appearance-none"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              disabled={loading}
            >
              {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent animate-spin" />
          <span className="font-black uppercase tracking-widest text-xs">Fetching Sermons</span>
        </div>
      )}
      
      {error && <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold">{error}</div>}

      {!loading && !error && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredKhutbahs.map((item, idx) => (
            <div key={idx} className="group flex flex-col justify-between bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 hover:border-emerald-600 transition-all">
               <div className="space-y-3 mb-4">
                   <span className="inline-block px-2 py-1 bg-[var(--bg-secondary)] text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] border border-[var(--border-color)]">
                       {item.category}
                   </span>
                   <h3 className="font-bold text-lg leading-tight text-[var(--text-primary)] group-hover:text-emerald-600 transition-colors line-clamp-3">
                       {item.title}
                   </h3>
               </div>
               
               <button 
                 onClick={() => handleReadSermon(item.url)}
                 disabled={detailLoading}
                 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] hover:text-emerald-600 transition-colors disabled:opacity-50 text-left"
               >
                 {detailLoading ? 'Loading...' : 'Read Sermon'} <BookOpen size={14} />
               </button>
            </div>
          ))}
        </div>
      )}

      {/* Sermon Detail Modal/Overlay */}
      {selectedSermon && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="bg-[var(--bg-primary)] w-full max-w-4xl max-h-[90vh] overflow-y-auto border-2 border-[var(--border-color)] shadow-2xl flex flex-col relative">
                  
                  {/* Header */}
                  <div className="sticky top-0 bg-[var(--bg-primary)] border-b-2 border-[var(--border-color)] p-6 flex justify-between items-start z-10">
                      <div className="space-y-2 pr-8">
                          <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text-primary)] leading-none">
                              {selectedSermon.title}
                          </h3>
                          <div className="flex items-center gap-4 text-[var(--text-secondary)] text-xs font-bold uppercase tracking-wider">
                              <span className="flex items-center gap-2"><Calendar size={14}/> {selectedSermon.date}</span>
                              <a href={selectedSermon.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-emerald-600"><ExternalLink size={14}/> Original Source</a>
                          </div>
                      </div>
                      <button 
                        onClick={closeDetail}
                        className="p-2 bg-[var(--bg-secondary)] hover:bg-red-500 hover:text-white transition-colors border border-[var(--border-color)]"
                      >
                          <X size={20} />
                      </button>
                  </div>

                  {/* Content */}
                  <div className="p-8 prose prose-emerald max-w-none dark:prose-invert prose-headings:font-black prose-headings:uppercase prose-p:font-medium prose-p:leading-relaxed">
                      <div dangerouslySetInnerHTML={{ __html: selectedSermon.content }} />
                  </div>

              </div>
          </div>
      )}
    </div>
  );
}