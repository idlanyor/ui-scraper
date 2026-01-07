import { useState } from 'react';
import axios from 'axios';
import { Download, ExternalLink } from 'lucide-react';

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
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Threads Downloader</h2>
        <p className="text-gray-400">Save images and videos from Threads</p>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input 
          type="text" 
          placeholder="Paste Threads URL here..." 
          className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-lg"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '...' : 'Fetch'}
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {data && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden shadow-2xl p-6 space-y-4">
           {data.videoUrl ? (
             <div className="bg-black rounded-lg overflow-hidden">
                <video src={data.videoUrl} controls className="w-full max-h-[500px]" poster={data.imageUrl} />
             </div>
           ) : data.imageUrl ? (
             <img src={data.imageUrl} alt="Post" className="w-full rounded-lg" />
           ) : (
             <div className="bg-gray-900 p-10 text-center text-gray-500 rounded-lg">No media found</div>
           )}

           <div className="space-y-2">
             <h3 className="text-xl font-bold">{data.title}</h3>
             <p className="text-gray-300">{data.description}</p>
           </div>

           <div className="flex gap-4 pt-4 border-t border-gray-800">
             {data.videoUrl && (
                <a 
                  href={data.videoUrl} 
                  download 
                  target="_blank"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-center font-bold flex items-center justify-center gap-2"
                >
                  <Download size={18} /> Download Video
                </a>
             )}
             {data.imageUrl && (
                <a 
                  href={data.imageUrl} 
                  download 
                  target="_blank"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg text-center font-bold flex items-center justify-center gap-2"
                >
                  <Download size={18} /> Download Image
                </a>
             )}
           </div>
        </div>
      )}
    </div>
  );
}
