import { useState } from 'react';
import axios from 'axios';
import { Search, Music, Video, Download, Loader2, Youtube } from 'lucide-react';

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
    
    let sanitizedUrl = input.trim();
    if (sanitizedUrl.includes('youtube.com/watch?v=http')) {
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
      
      const downloadLink = data.link || data.url;
      
      if (downloadLink) {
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
    const url = video.url || `https://www.youtube.com/watch?v=${video.id || video.videoId}`;
    setInput(url);
    setMode('convert');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Youtube className="text-red-600" size={36} />
            YouTube Engine
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Multi-format media extraction service.</p>
        </div>

        <div className="flex bg-[var(--bg-primary)] p-1 border-2 border-[var(--border-color)]">
          <button 
            onClick={() => setMode('convert')} 
            className={`px-6 py-2 font-black uppercase tracking-widest text-[10px] transition-all ${mode === 'convert' ? 'bg-red-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            Direct URL
          </button>
          <button 
            onClick={() => setMode('search')} 
            className={`px-6 py-2 font-black uppercase tracking-widest text-[10px] transition-all ${mode === 'search' ? 'bg-blue-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          >
            Global Search
          </button>
        </div>
      </div>

      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8">
        {mode === 'convert' ? (
          <form onSubmit={handleConvert} className="space-y-8 max-w-2xl mx-auto text-center">
             <div className="flex gap-4 justify-center">
               <button
                 type="button"
                 onClick={() => setDownloadMode('audio')}
                 className={`flex items-center gap-2 px-6 py-3 border-2 font-black uppercase tracking-widest text-[10px] transition-all ${downloadMode === 'audio' ? 'bg-red-600 text-white border-red-600' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
               >
                 <Music size={14} /> Audio Output
               </button>
               <button
                 type="button"
                 onClick={() => setDownloadMode('video')}
                 className={`flex items-center gap-2 px-6 py-3 border-2 font-black uppercase tracking-widest text-[10px] transition-all ${downloadMode === 'video' ? 'bg-red-600 text-white border-red-600' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
               >
                 <Video size={14} /> Video Output
               </button>
               {downloadMode === 'video' && (
                 <select 
                   value={videoQuality}
                   onChange={(e) => setVideoQuality(e.target.value)}
                   className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] px-4 py-2 font-bold outline-none"
                 >
                   <option value="1080">1080p</option>
                   <option value="720">720p</option>
                   <option value="480">480p</option>
                 </select>
               )}
             </div>

             <div className="relative">
               <input 
                type="text" 
                placeholder="https://www.youtube.com/watch?v=..." 
                className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pr-36 focus:outline-none focus:border-red-600 transition-all font-medium"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button 
                type="submit" 
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-red-600 text-white px-8 font-black uppercase tracking-widest text-xs hover:opacity-90 disabled:opacity-50 transition-all"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Convert'}
              </button>
             </div>
          </form>
        ) : (
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
             <div className="relative">
               <input 
                type="text" 
                placeholder="Enter video title or keywords..." 
                className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pr-36 focus:outline-none focus:border-blue-600 transition-all font-medium"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button 
                type="submit" 
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-8 font-black uppercase tracking-widest text-xs hover:opacity-90 disabled:opacity-50 transition-all"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
              </button>
             </div>
          </form>
        )}
      </div>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-5 font-bold text-sm max-w-2xl mx-auto">
          {error}
        </div>
      )}

      {/* Convert Result */}
      {mode === 'convert' && convertResult && (
        <div className="bg-[var(--bg-primary)] border-4 border-[var(--border-color)] p-8 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8 animate-in zoom-in-95 duration-500">
           <div className="w-48 h-48 border-2 border-[var(--border-color)] p-1 shrink-0">
             <img src={convertResult.thumb} alt="Thumbnail" className="w-full h-full object-cover grayscale" />
           </div>
           <div className="flex-1 space-y-6 text-center md:text-left">
             <h3 className="font-black text-2xl uppercase tracking-tighter text-[var(--text-primary)] line-clamp-2">{convertResult.title}</h3>
             <div className="flex justify-center md:justify-start">
                <a href={convertResult.link} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 text-white px-10 py-4 font-black uppercase tracking-widest text-xs hover:opacity-90 transition-all flex items-center gap-3">
                  <Download size={18} /> Download {convertResult.format}
                </a>
             </div>
           </div>
        </div>
      )}

      {/* Search Results */}
      {mode === 'search' && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item, idx) => (
            <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] overflow-hidden hover:border-blue-600 transition-all group">
              <div className="relative aspect-video border-b-2 border-[var(--border-color)] group-hover:border-blue-600">
                 <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                 <div className="absolute bottom-0 right-0 bg-blue-600 text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest">{item.duration}</div>
              </div>
              <div className="p-5 space-y-4">
                <h3 className="font-bold uppercase tracking-tight text-sm text-[var(--text-primary)] line-clamp-2 group-hover:text-blue-600 transition-colors" title={item.title}>{item.title}</h3>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase text-[var(--text-secondary)] tracking-widest">
                   <span>{item.author}</span>
                   <span>{item.views}</span>
                </div>
                <button 
                  onClick={() => convertFromSearch(item)}
                  className="w-full border-2 border-[var(--border-color)] text-[var(--text-secondary)] py-3 font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                >
                  Process Extraction
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
