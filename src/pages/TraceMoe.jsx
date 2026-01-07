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
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center md:justify-start gap-3">
          <Play className="text-blue-500 fill-blue-500" size={32} />
          <span>Anime Scene Search</span>
        </h2>
        <p className="text-gray-400 mt-2">Cari tahu judul anime dan episode dari sebuah screenshot menggunakan trace.moe</p>
      </div>

      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 shadow-xl">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* URL Input */}
            <div className="space-y-2">
              <label className="text-xs text-gray-400 uppercase font-bold tracking-wider flex items-center gap-2">
                <ImageIcon size={14} className="text-blue-500" />
                URL Gambar Screenshot
              </label>
              <input 
                type="text" 
                placeholder="Tempelkan URL gambar (jpg, png, dsb.)"
                value={imageUrl}
                onChange={(e) => {
                    setImageUrl(e.target.value);
                    if (e.target.value) clearFile();
                }}
                className="w-full bg-gray-950 border border-gray-700 rounded-xl p-3.5 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 focus:outline-none transition-all"
              />
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <label className="text-xs text-gray-400 uppercase font-bold tracking-wider flex items-center gap-2">
                <Upload size={14} className="text-purple-500" />
                Upload File Gambar
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-3 text-center cursor-pointer transition-all ${selectedFile ? 'border-purple-500 bg-purple-500/5' : 'border-gray-700 hover:border-gray-500 bg-gray-950/50'}`}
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
                    <span className="text-sm text-purple-400 font-medium truncate max-w-[200px]">{selectedFile.name}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); clearFile(); }} className="p-1 hover:bg-purple-500/20 rounded">
                      <X size={16} className="text-purple-400" />
                    </button>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 flex items-center justify-center gap-2 py-1">
                    <Upload size={16} />
                    <span>Klik untuk upload gambar</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2 text-lg active:scale-[0.98]"
          >
            {loading ? <RefreshCw size={24} className="animate-spin" /> : <Search size={24} />}
            <span>{loading ? 'Sedang Mencari...' : 'Cari Anime Sekarang'}</span>
          </button>
        </form>
      </div>

      {previewUrl && (
        <div className="flex justify-center animate-in fade-in zoom-in-95">
          <div className="relative group">
            <img src={previewUrl} alt="Preview" className="max-h-48 rounded-xl border border-gray-700 shadow-2xl" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
               <p className="text-white text-xs font-bold uppercase tracking-widest">Image Preview</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-950/40 border border-red-900/50 p-4 rounded-xl flex items-center gap-3 text-red-200 animate-in fade-in zoom-in-95">
          <AlertCircle className="shrink-0 text-red-500" size={24} />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {results.map((item, idx) => (
            <div key={idx} className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden group hover:border-blue-900/50 transition-all flex flex-col shadow-lg">
              <div className="relative aspect-video overflow-hidden bg-black">
                <img 
                  src={item.image} 
                  alt="Screenshot" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-blue-600/90 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                  {(item.similarity * 100).toFixed(1)}% Match
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
                    {item.anilist?.title?.romaji || item.filename}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {item.anilist?.title?.english || item.anilist?.title?.native}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-400 bg-gray-900/50 p-2 rounded-lg border border-gray-800">
                    <Info size={14} className="text-blue-500" />
                    <span>Ep {item.episode || '?'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 bg-gray-900/50 p-2 rounded-lg border border-gray-800">
                    <Clock size={14} className="text-blue-500" />
                    <span>{formatTime(item.from)}</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                   <a 
                    href={item.video} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-gray-300 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 border border-gray-800"
                  >
                    <Play size={12} /> Preview Video
                  </a>
                  <a 
                    href={`https://anilist.co/anime/${item.anilist}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-900 hover:bg-gray-800 text-gray-300 rounded-lg transition-colors border border-gray-800"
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
        <div className="text-center py-20 bg-gray-950 rounded-2xl border border-gray-800 border-dashed">
          <p className="text-gray-500">Tidak ada hasil yang ditemukan.</p>
        </div>
      )}
    </div>
  );
}