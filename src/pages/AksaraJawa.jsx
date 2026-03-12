import { useState } from 'react';
import axios from 'axios';
import { Languages, ArrowRightLeft, Copy, Check } from 'lucide-react';

export default function AksaraJawa() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [mode, setMode] = useState('latin-to-aksara'); // 'latin-to-aksara' or 'aksara-to-latin'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleTransliterate = async (e) => {
    e.preventDefault();
    if (!text) return;
    
    setLoading(true);
    setError(null);
    setResult('');
    
    try {
      const { data } = await axios.post('/api/aksara', { text, mode });
      if (data.error) throw new Error(data.error);
      setResult(data.result);
    } catch (err) {
      setError(err.message || 'Failed to transliterate');
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    setMode(mode === 'latin-to-aksara' ? 'aksara-to-latin' : 'latin-to-aksara');
    setText(result);
    setResult(text);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Languages className="text-[var(--accent-color)]" size={36} />
            Aksara Jawa
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Transliterasi Latin ke Aksara Jawa (dan sebaliknya).</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-stretch gap-0 border-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
        <div className="flex-1 flex flex-col border-b-2 md:border-b-0 md:border-r-2 border-[var(--border-color)]">
            <div className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs font-black uppercase tracking-widest px-6 py-4 border-b-2 border-[var(--border-color)]">
                {mode === 'latin-to-aksara' ? 'Latin Input' : 'Aksara Output'}
            </div>
            <textarea 
                className="w-full flex-1 bg-[var(--bg-primary)] text-[var(--text-primary)] p-6 focus:outline-none focus:bg-[var(--bg-secondary)]/30 transition-all resize-none md:text-lg font-medium min-h-[200px]"
                placeholder="Type content here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
        </div>

        <div className="relative flex items-center justify-center -my-3 md:-mx-3 md:my-auto z-10 p-4">
           <button 
                onClick={handleSwap}
                className="p-4 bg-[var(--accent-color)] text-white hover:opacity-90 transition-all border-4 border-[var(--bg-primary)] shadow-lg"
                title="Swap Language"
            >
                <ArrowRightLeft size={20} />
            </button>
        </div>

        <div className="flex-1 flex flex-col">
            <div className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs font-black uppercase tracking-widest px-6 py-4 border-b-2 border-[var(--border-color)] flex justify-between items-center">
                <span>{mode === 'latin-to-aksara' ? 'Aksara Result' : 'Latin Result'}</span>
                {result && (
                    <button onClick={copyToClipboard} className="text-[var(--accent-color)] hover:text-[var(--text-primary)] flex items-center gap-2 transition-colors">
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span className="text-[10px] font-bold">{copied ? 'COPIED' : 'COPY'}</span>
                    </button>
                )}
            </div>
            <div className="w-full flex-1 bg-[var(--bg-primary)] text-[var(--text-primary)] p-6 min-h-[200px] overflow-y-auto md:text-2xl font-javanese leading-relaxed relative">
                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-primary)]/80 backdrop-blur-sm">
                        <div className="w-8 h-8 border-4 border-[var(--accent-color)] border-t-transparent animate-spin"></div>
                    </div>
                ) : (
                    result || <span className="text-[var(--text-secondary)] text-base font-sans font-medium opacity-50">Translation results will appear here...</span>
                )}
            </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
            onClick={handleTransliterate}
            disabled={loading || !text}
            className="w-full md:w-auto bg-[var(--accent-color)] hover:opacity-90 text-white px-10 py-4 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
            <Languages size={18} />
            {loading ? 'Processing...' : 'Transliterate'}
        </button>
      </div>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 space-y-6">
          <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-primary)]">About Aksara Jawa</h3>
          <p className="text-[var(--text-secondary)] leading-relaxed font-medium max-w-3xl">
            Aksara Jawa (Hanacaraka) is a traditional script used to write the Javanese language. 
            It consists of 20 basic letters (Nglegena), pairs (Pasangan), and various diacritics (Sandhangan).
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2 pt-4">
              {['ha','na','ca','ra','ka','da','ta','sa','wa','la','pa','dha','ja','ya','nya','ma','ga','ba','tha','nga'].map(a => (
                  <div key={a} className="bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)] text-center hover:border-[var(--accent-color)] transition-colors group cursor-default">
                      <div className="text-xl text-[var(--accent-color)] font-bold mb-1">{a}</div>
                      <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">{a}</div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
}
