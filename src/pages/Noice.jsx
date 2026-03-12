import { useState } from 'react';
import axios from 'axios';
import { Headphones, ExternalLink, Download, Mic2 } from 'lucide-react';

export default function Noice() {
  const [url, setUrl] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const { data: result } = await axios.post('/api/noice', { url });
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch Noice audio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Mic2 className="text-purple-600" size={36} />
            Noice Extractor
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Audio stream extractor for Noice content.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative flex">
        <div className="relative flex-1">
            <Headphones className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Paste Noice URL here..." 
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-purple-600 transition-all font-medium"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-purple-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 border-2 border-purple-600"
        >
          {loading ? '...' : 'Extract'}
        </button>
      </form>
      
      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent animate-spin" />
          <p className="text-[var(--text-secondary)] font-black uppercase tracking-widest text-xs animate-pulse">Processing Stream</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {data && (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 md:p-12 space-y-8 animate-in slide-in-from-bottom-4 duration-500 shadow-xl">
           <div className="w-24 h-24 bg-purple-600 flex items-center justify-center mx-auto text-white border-4 border-[var(--bg-primary)] outline outline-2 outline-purple-600">
             <Headphones size={40} />
           </div>

           <div className="text-center space-y-2">
             <h3 className="text-2xl font-black text-[var(--text-primary)] uppercase tracking-tight">{data.title}</h3>
             <p className="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-xs">Audio Ready</p>
           </div>

           {data.audioSrc ? (
             <div className="space-y-6">
               <div className="bg-[var(--bg-secondary)] p-4 border-2 border-[var(--border-color)]">
                  <audio controls className="w-full accent-purple-600" src={data.audioSrc} autoPlay>
                    Your browser does not support the audio element.
                  </audio>
               </div>
               <a 
                 href={data.audioSrc} 
                 download
                 className="flex items-center justify-center gap-2 w-full bg-[var(--text-primary)] hover:bg-purple-600 text-[var(--bg-primary)] hover:text-white py-4 font-black uppercase tracking-widest text-xs transition-colors"
               >
                 <Download size={16} /> Download MP3
               </a>
             </div>
           ) : (
             <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 text-yellow-600 font-bold text-sm">
               No direct audio source found.
             </div>
           )}

           <div className="pt-8 border-t-2 border-[var(--border-color)] flex justify-center">
             <a 
               href={url} 
               target="_blank" 
               rel="noreferrer"
               className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-purple-600 font-bold uppercase tracking-widest text-xs transition-colors"
             >
               Open Original Source <ExternalLink size={14} />
             </a>
           </div>
        </div>
      )}
    </div>
  );
}
