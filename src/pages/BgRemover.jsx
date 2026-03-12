import { useState, useCallback, useRef } from 'react';
import axios from 'axios';

const API_BASE = '/api';

export default function BgRemover() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [method, setMethod] = useState('birefnet');
  const fileInputRef = useRef(null);

  const methods = [
    { id: 'birefnet', name: 'BiRefNet (Best Quality)' },
    { id: 'inspyrenet', name: 'InspyreNet (High Detail)' },
    { id: 'u2net', name: 'U2Net (Balanced)' },
    { id: 'toonout', name: 'ToonOut (Cartoon Style)' },
    { id: 'isnet-general-use', name: 'ISNet (General)' },
    { id: 'isnet-anime', name: 'ISNet (Anime/Illustration)' },
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!preview) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE}/bgremover`, {
        image: preview,
        method: method
      });

      if (response.data.status) {
        setResult(response.data.result);
      } else {
        setError(response.data.error || 'Failed to remove background');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadResult = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result;
    link.download = `bg-removed-${method}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div>
        <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)]">
          Background Remover <span className="text-[var(--accent-color)]">HD</span>
        </h2>
        <p className="text-[var(--text-secondary)] font-medium mt-2">
          Remove backgrounds from your images instantly using professional AI models.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar / Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-4">
            <h3 className="font-bold uppercase text-sm tracking-widest text-[var(--text-secondary)]">Settings</h3>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all
                ${preview ? 'border-[var(--accent-color)] bg-[var(--accent-color)]/5' : 'border-[var(--border-color)] hover:border-[var(--accent-color)]'}
              `}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              <div className="flex flex-col items-center space-y-2">
                <svg className="w-8 h-8 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  {file ? file.name : 'Select or Drop Image'}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">PNG, JPG, WebP up to 10MB</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-bold uppercase text-[10px] tracking-widest text-[var(--text-secondary)]">Model Method</label>
              <select 
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent-color)]"
              >
                {methods.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleUpload}
              disabled={!preview || loading}
              className={`
                w-full py-4 font-black uppercase tracking-widest transition-all
                ${!preview || loading 
                  ? 'bg-[var(--border-color)] text-[var(--text-secondary)] cursor-not-allowed' 
                  : 'bg-[var(--accent-color)] text-white hover:opacity-90 active:scale-[0.98]'}
              `}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : 'Remove Background'}
            </button>

            {result && (
              <button
                onClick={downloadResult}
                className="w-full py-4 border border-[var(--accent-color)] text-[var(--accent-color)] font-black uppercase tracking-widest hover:bg-[var(--accent-color)] hover:text-white transition-all active:scale-[0.98]"
              >
                Download HD
              </button>
            )}
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold">
              Error: {error}
            </div>
          )}

          <div className="p-6 bg-[var(--bg-primary)] border border-[var(--border-color)]">
            <h3 className="font-bold uppercase text-sm tracking-widest text-[var(--text-secondary)] mb-4">Tips</h3>
            <ul className="text-xs text-[var(--text-secondary)] space-y-2 font-medium">
              <li>• BiRefNet is the best quality model for most images.</li>
              <li>• InspyreNet works best for complex edges like hair.</li>
              <li>• ISNet-Anime is specialized for 2D illustrations.</li>
              <li>• Direct API processing: no login required.</li>
            </ul>
          </div>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video bg-neutral-900 border border-[var(--border-color)] overflow-hidden rounded-lg group">
            {!preview && !result && (
              <div className="absolute inset-0 flex items-center justify-center text-[var(--text-secondary)] font-bold uppercase tracking-widest text-sm">
                No image selected
              </div>
            )}

            {preview && !result && (
              <img src={preview} alt="Original" className="w-full h-full object-contain" />
            )}

            {result && (
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Checkerboard background for transparent result */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/checkerboard.png')] opacity-20"></div>
                
                {/* Result Image */}
                <img src={result} alt="Result" className="max-w-full max-h-full object-contain relative z-10" />
              </div>
            )}

            {loading && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-[var(--accent-color)]/30 border-t-[var(--accent-color)] rounded-full animate-spin"></div>
                <div className="text-white font-black uppercase tracking-widest text-sm">AI is working...</div>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center text-[var(--text-secondary)]">
            <span className="text-xs font-bold uppercase tracking-widest">
              {result ? 'Result (Background Removed)' : 'Image Preview'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}