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
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Translate Aksara Jawa</h2>
        <p className="text-gray-400">Konversi Latin ke Aksara Jawa dan sebaliknya</p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="flex-1 w-full">
            <div className="bg-gray-800 text-gray-400 text-xs font-bold uppercase px-4 py-2 rounded-t-lg border-x border-t border-gray-700">
                {mode === 'latin-to-aksara' ? 'Latin' : 'Aksara Jawa'}
            </div>
            <textarea 
                className="w-full bg-gray-950 border border-gray-700 text-white p-4 rounded-b-lg h-48 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none md:text-xl"
                placeholder="Masukkan teks di sini..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
        </div>

        <button 
            onClick={handleSwap}
            className="p-3 bg-gray-800 hover:bg-gray-700 text-orange-500 rounded-full transition-all border border-gray-700 shadow-lg"
            title="Swap Language"
        >
            <ArrowRightLeft size={24} />
        </button>

        <div className="flex-1 w-full">
            <div className="bg-gray-800 text-gray-400 text-xs font-bold uppercase px-4 py-2 rounded-t-lg border-x border-t border-gray-700 flex justify-between items-center">
                <span>{mode === 'latin-to-aksara' ? 'Aksara Jawa' : 'Latin'}</span>
                {result && (
                    <button onClick={copyToClipboard} className="text-orange-500 hover:text-orange-400 flex items-center gap-1">
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span className="text-[10px]">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                )}
            </div>
            <div className="w-full bg-gray-900 border border-gray-700 text-white p-4 rounded-b-lg h-48 overflow-y-auto md:text-2xl font-javanese leading-relaxed relative">
                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                    </div>
                ) : (
                    result || <span className="text-gray-600 text-base md:text-xl">Hasil terjemahan akan muncul di sini...</span>
                )}
            </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button 
            onClick={handleTransliterate}
            disabled={loading || !text}
            className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-xl font-bold text-lg transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
            <Languages size={20} />
            {loading ? 'Sedang Diproses...' : 'Terjemahkan'}
        </button>
      </div>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 space-y-4">
          <h3 className="text-xl font-bold">Tentang Aksara Jawa</h3>
          <p className="text-gray-400 leading-relaxed">
            Aksara Jawa, juga dikenal sebagai Hanacaraka atau Carakan, adalah salah satu aksara tradisional Nusantara yang digunakan untuk menulis bahasa Jawa. 
            Aksara ini memiliki 20 huruf dasar (Nglegena), pasangan, serta berbagai sandangan untuk bunyi vokal dan konsonan akhir.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 pt-4">
              {['ha','na','ca','ra','ka','da','ta','sa','wa','la','pa','dha','ja','ya','nya','ma','ga','ba','tha','nga'].map(a => (
                  <div key={a} className="bg-gray-900 p-3 rounded-xl border border-gray-800 text-center space-y-1">
                      <div className="text-2xl text-orange-500 font-bold">{a}</div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
}
