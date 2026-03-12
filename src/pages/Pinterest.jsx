import { useState } from 'react';
import axios from 'axios';
import { Search, Download, Play, MessageCircle, Heart, Share2, Video } from 'lucide-react';

export default function Pinterest() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDownload = async (e) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data } = await axios.post('/api/pinterest', { url });
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to download video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center justify-center gap-3">
          <span className="bg-red-600 text-white p-2 rounded-lg"><Video size={32} /></span>
          Pinterest Video
        </h2>
        <p className="text-[var(--text-secondary)] font-medium">Download high-quality videos from Pinterest.</p>
      </div>

      <form onSubmit={handleDownload} className="relative group">
        <div className="absolute inset-0 bg-red-600/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex shadow-2xl">
          <input
            type="text"
            placeholder="Paste Pinterest video URL here..."
            className="flex-1 bg-[var(--bg-secondary)] border-2 border-r-0 border-[var(--border-color)] px-6 py-4 outline-none focus:border-red-600 focus:bg-[var(--bg-primary)] transition-all font-medium text-[var(--text-primary)] rounded-l-xl"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 rounded-r-xl border-2 border-red-600"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Download <Search size={16} />
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold rounded-r-lg animate-in slide-in-from-top-2">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] rounded-2xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4">
          <div className="p-6 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center gap-4">
            {result.author?.image && (
                <img src={result.author.image} alt={result.author.username} className="w-12 h-12 rounded-full border-2 border-[var(--border-color)]" />
            )}
            <div>
                <h3 className="font-bold text-[var(--text-primary)] flex items-center gap-2">
                    {result.author?.fullName || 'Unknown'}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)] font-mono">
                    <span>@{result.author?.username}</span>
                    {result.author?.followers !== undefined && (
                        <>
                            <span>•</span>
                            <span className="font-bold">{result.author.followers.toLocaleString()} Followers</span>
                        </>
                    )}
                </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2">
            <div className="bg-black flex items-center justify-center p-4">
                <video 
                    src={result.video.url} 
                    poster={result.video.poster} 
                    controls 
                    className="max-h-[400px] w-full object-contain rounded-lg"
                />
            </div>

            <div className="p-6 space-y-6 flex flex-col justify-center">
                <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 line-clamp-2">{result.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] line-clamp-4 leading-relaxed">{result.description}</p>
                </div>

                <div className="flex items-center justify-between text-sm font-bold text-[var(--text-secondary)] bg-[var(--bg-secondary)] p-4 rounded-xl border border-[var(--border-color)]">
                    <div className="flex flex-col items-center">
                        <Heart size={18} className="mb-1 text-red-500" />
                        <span>{result.stats.reactions || 0}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <MessageCircle size={18} className="mb-1 text-blue-500" />
                        <span>{result.stats.comments || 0}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <Share2 size={18} className="mb-1 text-green-500" />
                        <span>{result.stats.saves || 0}</span>
                    </div>
                </div>

                <a 
                    href={result.video.url}
                    download={`pinterest_${result.id}.mp4`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-3 bg-[var(--text-primary)] text-[var(--bg-primary)] py-4 rounded-xl font-black uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                    <Download size={20} />
                    Download Video
                </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
