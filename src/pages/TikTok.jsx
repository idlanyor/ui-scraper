import { useState } from 'react';
import axios from 'axios';
import { Download, Play, MessageCircle, Heart, Share2 } from 'lucide-react';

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
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">TikTok Downloader</h2>
        <p className="text-gray-400">Download videos without watermark</p>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input 
          type="text" 
          placeholder="Paste TikTok URL here..." 
          className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-lg"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '...' : 'Download'}
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {data && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">
            {/* Video Preview */}
            <div className="relative bg-black aspect-[9/16] md:aspect-auto">
               <video 
                 src={data.videoUrl} 
                 poster={data.coverUrl} 
                 controls 
                 className="w-full h-full object-contain"
               />
            </div>

            {/* Info */}
            <div className="p-6 space-y-6 flex flex-col justify-center">
              <div className="flex items-center space-x-4">
                <img src={data.author.avatar} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-gray-800" />
                <div>
                  <h3 className="font-bold text-lg">{data.author.nickname}</h3>
                  <p className="text-gray-400 text-sm">@{data.author.uniqueId}</p>
                </div>
              </div>

              <p className="text-gray-300 italic">"{data.description}"</p>

              <div className="flex justify-between text-gray-400 text-sm border-t border-gray-800 pt-4">
                <div className="flex flex-col items-center">
                  <Play size={16} className="mb-1" />
                  <span>{data.stats.plays}</span>
                </div>
                <div className="flex flex-col items-center">
                  <Heart size={16} className="mb-1" />
                  <span>{data.stats.likes}</span>
                </div>
                <div className="flex flex-col items-center">
                  <MessageCircle size={16} className="mb-1" />
                  <span>{data.stats.comments}</span>
                </div>
                <div className="flex flex-col items-center">
                  <Share2 size={16} className="mb-1" />
                  <span>{data.stats.shares}</span>
                </div>
              </div>

              <a 
                href={data.videoUrl} 
                download="tiktok_video.mp4"
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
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
