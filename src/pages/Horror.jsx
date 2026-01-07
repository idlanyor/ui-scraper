import { useState, useEffect } from 'react';
import axios from 'axios';
import { Skull, Ghost, RefreshCw, BookOpen, AlertCircle, Quote } from 'lucide-react';

export default function Horror() {
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStory = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get('/api/horor/random');
      setStory(data);
    } catch (err) {
      setError('Gagal memuat cerita horor. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStory();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center justify-center md:justify-start gap-3">
            <Skull className="text-red-600" size={32} />
            <span>Cerita Horor Random</span>
          </h2>
          <p className="text-gray-400 mt-2">Kumpulan cerita creepypasta dan urban legend mencekam</p>
        </div>
        
        <button 
          onClick={fetchStory}
          disabled={loading}
          className="bg-red-900/40 hover:bg-red-800/60 text-red-400 border border-red-900/50 px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 font-bold disabled:opacity-50"
        >
          {loading ? <RefreshCw size={18} className="animate-spin" /> : <Ghost size={18} />}
          <span>Cerita Baru</span>
        </button>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
           <div className="relative">
              <Ghost size={64} className="text-gray-800 animate-bounce" />
              <div className="absolute inset-0 bg-red-600/20 blur-2xl rounded-full animate-pulse"></div>
           </div>
           <p className="text-gray-500 font-medium animate-pulse">Memanggil arwah cerita...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-950/40 border border-red-900/50 p-6 rounded-2xl flex items-center gap-4 text-red-200">
          <AlertCircle className="text-red-500" size={32} />
          <p>{error}</p>
        </div>
      )}

      {story && !loading && (
        <div className="bg-gray-950 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="p-8 md:p-12 space-y-8">
            <header className="space-y-4 text-center">
              <div className="flex justify-center">
                 <Quote className="text-red-900/40" size={48} />
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight uppercase tracking-tight">
                {story.title}
              </h1>
              <div className="h-1 w-24 bg-red-600 mx-auto rounded-full"></div>
            </header>

            <div className="prose prose-invert max-w-none">
              {story.content.split('\n\n').map((para, i) => (
                para.trim() && (
                  <p key={i} className="text-gray-300 leading-relaxed text-lg mb-6 whitespace-pre-wrap">
                    {para.trim()}
                  </p>
                )
              ))}
            </div>

            <footer className="pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4">
               <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <BookOpen size={16} />
                  <span>Sumber: sicreepy.blogspot.com</span>
               </div>
               <a 
                href={story.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 text-sm font-bold underline decoration-red-900/50 underline-offset-4"
               >
                 Baca di Sumber Asli
               </a>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
