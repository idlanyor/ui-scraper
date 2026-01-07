import { useState } from 'react';
import axios from 'axios';
import { Search, Music, Video, Download, Loader2 } from 'lucide-react';

export default function Ytmp3() {
  const [mode, setMode] = useState('convert'); // 'convert' or 'search'
  const [downloadMode, setDownloadMode] = useState('audio'); // 'audio' or 'video'
  const [videoQuality, setVideoQuality] = useState('720');
  const [input, setInput] = useState('');
  const [results, setResults] = useState([]);
  const [convertResult, setConvertResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!input) return;
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const { data } = await axios.post('/api/ytmp3/search', { query: input });
      if (Array.isArray(data)) setResults(data);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async (e) => {
    e.preventDefault();
    if (!input) return;
    
    // Simple URL sanitization to fix common issues like double prefixes
    let sanitizedUrl = input.trim();
    if (sanitizedUrl.includes('youtube.com/watch?v=http')) {
       // Fix case where user might have pasted something like https://youtube.com/watch?v=https://...
       const parts = sanitizedUrl.split('watch?v=');
       if (parts.length > 2) {
          sanitizedUrl = parts[parts.length - 1];
       } else if (parts[1].startsWith('http')) {
          sanitizedUrl = parts[1];
       }
    }

    setLoading(true);
    setError(null);
    setConvertResult(null);
    try {
      const { data } = await axios.post('/api/ytmp3/convert', { 
        url: sanitizedUrl,
        downloadMode,
        videoQuality
      });
      
      // Sangat fleksibel: jika ada link atau url, berarti sukses
      const downloadLink = data.link || data.url;
      
      if (downloadLink) {
        // Ekstrak video ID untuk thumbnail fallback
        let videoId = '';
        const vMatch = sanitizedUrl.match(/[?&]v=([^&]+)/);
        const beMatch = sanitizedUrl.match(/youtu\.be\/([^?&]+)/);
        if (vMatch) videoId = vMatch[1];
        else if (beMatch) videoId = beMatch[1];

        setConvertResult({
           ...data,
           link: downloadLink,
           thumb: data.thumb || (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : ''),
           format: downloadMode === 'audio' ? 'MP3' : 'MP4'
        });
      } else {
        throw new Error(data.message || 'Gagal mendapatkan link download');
      }
    } catch (err) {
      setError(err.message || 'Conversion failed');
    } finally {
      setLoading(false);
    }
  };

  const convertFromSearch = (video) => {
    // If the search result already provides a full URL, use it. 
    // Otherwise construct it from videoId.
    const url = video.url || `https://www.youtube.com/watch?v=${video.id || video.videoId}`;
    setInput(url);
    setMode('convert');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">YouTube Converter</h2>
        <p className="text-gray-400">Search and download MP3/MP4</p>
      </div>

      <div className="flex justify-center space-x-4">
        <button 
          onClick={() => setMode('convert')} 
          className={`px-6 py-2 rounded-full font-medium transition-all ${mode === 'convert' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
        >
          Convert URL
        </button>
        <button 
          onClick={() => setMode('search')} 
          className={`px-6 py-2 rounded-full font-medium transition-all ${mode === 'search' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
        >
          Search Video
        </button>
      </div>

      {mode === 'convert' && (
        <form onSubmit={handleConvert} className="relative max-w-2xl mx-auto space-y-4">
           <div className="flex gap-4 justify-center">
             <button
               type="button"
               onClick={() => setDownloadMode('audio')}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${downloadMode === 'audio' ? 'bg-red-600/20 border-red-600 text-red-500' : 'border-gray-800 text-gray-400'}`}
             >
               <Music size={18} /> Audio (MP3)
             </button>
             <button
               type="button"
               onClick={() => setDownloadMode('video')}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${downloadMode === 'video' ? 'bg-red-600/20 border-red-600 text-red-500' : 'border-gray-800 text-gray-400'}`}
             >
               <Video size={18} /> Video (MP4)
             </button>
             {downloadMode === 'video' && (
               <select 
                 value={videoQuality}
                 onChange={(e) => setVideoQuality(e.target.value)}
                 className="bg-gray-950 border border-gray-800 text-gray-300 rounded-lg px-3 py-2 outline-none"
               >
                 <option value="1080">1080p</option>
                 <option value="720">720p</option>
                 <option value="480">480p</option>
                 <option value="360">360p</option>
               </select>
             )}
           </div>

           <div className="relative">
             <input 
              type="text" 
              placeholder="Paste YouTube URL here..." 
              className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all shadow-lg"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 bg-red-600 hover:bg-red-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Convert'}
            </button>
           </div>
        </form>
      )}

      {mode === 'search' && (
        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
           <input 
            type="text" 
            placeholder="Search query..." 
            className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Search />}
          </button>
        </form>
      )}

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center max-w-2xl mx-auto">{error}</div>}

      {/* Convert Result */}
      {mode === 'convert' && convertResult && (
        <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 max-w-2xl mx-auto flex items-center gap-6">
           <img src={convertResult.thumb} alt="Thumbnail" className="w-32 h-32 object-cover rounded-lg" />
           <div className="flex-1 space-y-2">
             <h3 className="font-bold text-lg line-clamp-2">{convertResult.title}</h3>
             <div className="flex gap-2">
                <a href={convertResult.link} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 text-sm">
                  <Download size={16} /> Download {convertResult.format}
                </a>
             </div>
           </div>
        </div>
      )}

      {/* Search Results */}
      {mode === 'search' && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item, idx) => (
            <div key={idx} className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-600/50 transition-all group">
              <div className="relative aspect-video">
                 <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                 <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">{item.duration}</div>
              </div>
              <div className="p-4 space-y-3">
                <h3 className="font-bold line-clamp-2 text-sm group-hover:text-blue-400 transition-colors" title={item.title}>{item.title}</h3>
                <div className="flex justify-between items-center text-xs text-gray-500">
                   <span>{item.author}</span>
                   <span>{item.views} views</span>
                </div>
                <button 
                  onClick={() => convertFromSearch(item)}
                  className="w-full border border-gray-700 hover:bg-gray-800 text-gray-300 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Select to Convert
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
