import { useState } from 'react';
import axios from 'axios';
import { Download, ExternalLink, AtSign } from 'lucide-react';

export default function Threads() {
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
      const { data: result } = await axios.post('/api/threads', { url });
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch Threads post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <AtSign className="text-[var(--text-primary)]" size={36} />
            Threads Saver
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Archive content from Threads.net.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative flex">
        <div className="relative flex-1">
            <AtSign className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Paste Threads URL here..." 
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-blue-600 transition-all font-medium"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 border-2 border-blue-600"
        >
          {loading ? '...' : 'Fetch'}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {data && (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] overflow-hidden shadow-xl animate-in slide-in-from-bottom-4 duration-500">
           {data.videoUrl ? (
             <div className="bg-black flex items-center justify-center border-b-2 border-[var(--border-color)]">
                <video src={data.videoUrl} controls className="max-h-[600px] w-auto max-w-full" poster={data.imageUrl} />
             </div>
           ) : data.imageUrl ? (
             <div className="bg-[var(--bg-secondary)] border-b-2 border-[var(--border-color)]">
                <img src={data.imageUrl} alt="Post" className="w-full h-auto object-contain max-h-[600px]" />
             </div>
           ) : (
             <div className="bg-[var(--bg-secondary)] p-12 text-center text-[var(--text-secondary)] border-b-2 border-[var(--border-color)]">
                <p className="font-bold uppercase tracking-widest text-xs">No media found</p>
             </div>
           )}

           <div className="p-8 space-y-6">
             <div className="space-y-2 border-l-4 border-blue-600 pl-6">
               <h3 className="text-xl font-bold text-[var(--text-primary)]">{data.title}</h3>
               <p className="text-[var(--text-secondary)] font-medium">{data.description}</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t-2 border-[var(--border-color)]">
               {data.videoUrl && (
                  <a 
                    href={data.videoUrl} 
                    download 
                    target="_blank"
                    className="bg-blue-600 hover:opacity-90 text-white py-4 text-center font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 border-2 border-blue-600"
                  >
                    <Download size={16} /> Save Video
                  </a>
               )}
               {data.imageUrl && (
                  <a 
                    href={data.imageUrl} 
                    download 
                    target="_blank"
                    className="bg-[var(--text-primary)] hover:opacity-90 text-[var(--bg-primary)] py-4 text-center font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 border-2 border-[var(--text-primary)]"
                  >
                    <Download size={16} /> Save Image
                  </a>
               )}
             </div>
           </div>
        </div>
      )}
    </div>
  );
}
