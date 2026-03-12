import { useState, useRef } from 'react';
import axios from 'axios';
import { Search, Image as ImageIcon, Play, Clock, Info, AlertCircle, RefreshCw, ExternalLink, Upload, X } from 'lucide-react';

export default function TraceMoe() {
  const [imageUrl, setImageUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Ukuran file terlalu besar. Maksimal 10MB.');
        return;
      }
      setSelectedFile(file);
      setImageUrl(''); // Clear URL if file is selected
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!imageUrl && !selectedFile) {
      setError('Masukkan URL gambar atau upload file terlebih dahulu');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      let payload = {};
      if (selectedFile) {
        payload = { image: previewUrl };
      } else {
        payload = { url: imageUrl };
      }

      const { data } = await axios.post('/api/trace-moe/search', payload);
      setResults(data.result);
    } catch (err) {
      setError(err.response?.data?.error || 'Gagal mencari adegan anime. Pastikan gambar valid.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Play className="text-blue-600" size={36} />
            <span>Trace Anime</span>
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Identify anime scenes from screenshots.</p>
        </div>
      </div>

      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 shadow-xl">
        <form onSubmit={handleSearch} className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* URL Input */}
            <div className="space-y-3">
              <label className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest flex items-center gap-2">
                <ImageIcon size={14} className="text-blue-600" />
                Screenshot URL
              </label>
              <input 
                type="text" 
                placeholder="Paste image URL (jpg, png)..."
                value={imageUrl}
                onChange={(e) => {
                    setImageUrl(e.target.value);
                    if (e.target.value) clearFile();
                }}
                className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] focus:border-blue-600 focus:outline-none transition-all font-medium"
              />
            </div>

            {/* File Upload */}
            <div className="space-y-3">
              <label className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest flex items-center gap-2">
                <Upload size={14} className="text-purple-600" />
                Upload Image File
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed p-4 text-center cursor-pointer transition-all ${selectedFile ? 'border-purple-600 bg-purple-600/5' : 'border-[var(--border-color)] hover:border-purple-600 bg-[var(--bg-secondary)]'}`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept="image/*"
                  className="hidden"
                />
                {selectedFile ? (
                  <div className="flex items-center justify-between px-2">
                    <span className="text-sm text-purple-600 font-bold truncate max-w-[200px]">{selectedFile.name}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); clearFile(); }} className="p-1 hover:bg-purple-600 hover:text-white text-purple-600 transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="text-xs font-bold text-[var(--text-secondary)] flex items-center justify-center gap-2 py-1 uppercase tracking-wider">
                    <Upload size={14} />
                    <span>Click to Upload</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:opacity-90 disabled:opacity-50 text-white font-black uppercase tracking-widest text-xs py-5 transition-all shadow-lg flex items-center justify-center space-x-3 active:scale-[0.99]"
          >
            {loading ? <RefreshCw size={18} className="animate-spin" /> : <Search size={18} />}
            <span>{loading ? 'Scanning Database...' : 'Analyze Screenshot'}</span>
          </button>
        </form>
      </div>

      {previewUrl && (
        <div className="flex justify-center animate-in fade-in zoom-in-95">
          <div className="relative group border-4 border-[var(--border-color)] bg-[var(--bg-primary)] p-2">
            <img src={previewUrl} alt="Preview" className="max-h-48 border border-[var(--border-color)]" />
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <p className="text-white text-[10px] font-black uppercase tracking-widest">Analysis Target</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 p-6 flex items-center gap-4 text-red-500 animate-in fade-in zoom-in-95">
          <AlertCircle className="shrink-0" size={24} />
          <p className="font-bold text-sm">{error}</p>
        </div>
      )}

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {results.map((item, idx) => (
            <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] group hover:border-blue-600 transition-all flex flex-col shadow-lg">
              <div className="relative aspect-video overflow-hidden bg-black border-b-2 border-[var(--border-color)]">
                <img 
                  src={item.image} 
                  alt="Screenshot" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                  {(item.similarity * 100).toFixed(1)}% Match
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col space-y-6">
                <div>
                  <h3 className="text-lg font-black text-[var(--text-primary)] leading-tight uppercase tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                    {item.anilist?.title?.romaji || item.filename}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-xs font-bold uppercase tracking-wide mt-2 line-clamp-1">
                    {item.anilist?.title?.english || item.anilist?.title?.native}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center gap-2 text-[var(--text-secondary)] bg-[var(--bg-secondary)] p-3 border-2 border-[var(--border-color)]">
                    <Info size={14} className="text-blue-600" />
                    <span className="font-bold uppercase">Ep {item.episode || '?'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--text-secondary)] bg-[var(--bg-secondary)] p-3 border-2 border-[var(--border-color)]">
                    <Clock size={14} className="text-blue-600" />
                    <span className="font-bold uppercase">{formatTime(item.from)}</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                   <a 
                    href={item.video} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-[var(--text-primary)] hover:bg-blue-600 text-[var(--bg-primary)] hover:text-white py-3 text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                  >
                    <Play size={12} /> Preview
                  </a>
                  <a 
                    href={`https://anilist.co/anime/${item.anilist}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-[var(--bg-secondary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors border-2 border-[var(--border-color)]"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {results && results.length === 0 && (
        <div className="text-center py-20 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] border-dashed">
          <p className="text-[var(--text-secondary)] font-bold uppercase tracking-widest text-xs">No matching scenes found.</p>
        </div>
      )}
    </div>
  );
}