import { useState } from 'react';
import axios from 'axios';
import { Download, Play, MessageCircle, Heart, Share2, Video } from 'lucide-react';

export default function TikTok() {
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
      const { data: result } = await axios.post('/api/tiktok', { url });
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Video className="text-[var(--accent-color)]" size={36} />
            TikTok Downloader
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Extract high-quality videos without watermark.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input 
          type="text" 
          placeholder="Paste TikTok URL here..." 
          className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pr-36 focus:outline-none focus:border-[var(--accent-color)] transition-all font-medium"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-[var(--accent-color)] hover:opacity-90 text-white px-8 font-bold uppercase tracking-widest text-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '...' : 'Process'}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {data && (
        <div className="grid md:grid-cols-2 border-2 border-[var(--border-color)] bg-[var(--bg-primary)] overflow-hidden">
          {/* Video Preview */}
          <div className="relative bg-black aspect-[9/16] md:aspect-auto flex items-center justify-center border-b-2 md:border-b-0 md:border-r-2 border-[var(--border-color)]">
             <video 
               src={data.videoUrl} 
               poster={data.coverUrl} 
               controls 
               className="max-h-full w-full object-contain"
             />
          </div>

          {/* Info */}
          <div className="p-8 space-y-8 flex flex-col justify-center">
            <div className="flex items-center space-x-4">
              <img src={data.author.avatar} alt="Avatar" className="w-14 h-14 border-2 border-[var(--border-color)] p-0.5" />
              <div>
                <h3 className="font-black text-xl text-[var(--text-primary)] leading-tight">{data.author.nickname}</h3>
                <p className="text-[var(--text-secondary)] text-sm font-bold">@{data.author.uniqueId}</p>
              </div>
            </div>

            <div className="bg-[var(--bg-secondary)] p-4 border border-[var(--border-color)]">
              <p className="text-[var(--text-primary)] text-sm font-medium italic leading-relaxed">"{data.description}"</p>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { icon: Play, val: data.stats.plays, label: 'Plays' },
                { icon: Heart, val: data.stats.likes, label: 'Likes' },
                { icon: MessageCircle, val: data.stats.comments, label: 'Comments' },
                { icon: Share2, val: data.stats.shares, label: 'Shares' },
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <stat.icon size={16} className="mx-auto text-[var(--accent-color)]" />
                  <div className="text-sm font-black text-[var(--text-primary)]">{stat.val}</div>
                  <div className="text-[10px] uppercase font-bold text-[var(--text-secondary)] tracking-tighter">{stat.label}</div>
                </div>
              ))}
            </div>

            <a 
              href={data.videoUrl} 
              download="tiktok_video.mp4"
              target="_blank"
              rel="noreferrer"
              className="block w-full bg-[var(--accent-color)] hover:opacity-90 text-white text-center py-4 font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3"
            >
              <Download size={18} />
              Download MP4
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
