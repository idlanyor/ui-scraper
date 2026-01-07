import { useState } from 'react';
import axios from 'axios';
import { Headphones, ExternalLink } from 'lucide-react';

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
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Noice Audio Extractor</h2>
        <p className="text-gray-400">Listen to Noice content without login</p>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input 
          type="text" 
          placeholder="Paste Noice URL here..." 
          className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all shadow-lg"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-purple-600 hover:bg-purple-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : 'Extract'}
        </button>
      </form>
      
      {loading && <p className="text-center text-gray-400 animate-pulse">Please wait, downloading and converting audio stream...</p>}

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {data && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden shadow-2xl p-8 space-y-6 text-center">
           <div className="w-20 h-20 bg-purple-900/50 rounded-full flex items-center justify-center mx-auto text-purple-400">
             <Headphones size={40} />
           </div>

           <div>
             <h3 className="text-2xl font-bold">{data.title}</h3>
             <p className="text-gray-400 mt-2">Audio Stream Ready</p>
           </div>

           {data.audioSrc ? (
             <div className="space-y-4">
               <audio controls className="w-full" src={data.audioSrc} autoPlay>
                 Your browser does not support the audio element.
               </audio>
               <a 
                 href={data.audioSrc} 
                 download
                 className="inline-block bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
               >
                 Download MP3
               </a>
             </div>
           ) : (
             <div className="bg-yellow-900/20 text-yellow-500 p-4 rounded-lg">
               No direct audio source found. It might be DRM protected or not available.
             </div>
           )}

           <div className="pt-4 border-t border-gray-800">
             <a 
               href={url} 
               target="_blank" 
               rel="noreferrer"
               className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
             >
               Open Original Link <ExternalLink size={16} className="ml-2" />
             </a>
           </div>
        </div>
      )}
    </div>
  );
}
