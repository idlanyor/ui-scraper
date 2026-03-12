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
    <div className="max-w-4xl mx-auto space-y-10 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Skull className="text-red-600" size={36} />
            <span>Horror Tales</span>
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Randomly generated creepypasta & urban legends.</p>
        </div>
        
        <button 
          onClick={fetchStory}
          disabled={loading}
          className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] hover:border-red-600 hover:text-red-600 px-6 py-3 font-black uppercase tracking-widest text-xs transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? <RefreshCw size={14} className="animate-spin" /> : <Ghost size={14} />}
          <span>Summon Story</span>
        </button>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
           <div className="relative">
              <Ghost size={64} className="text-[var(--text-secondary)] animate-bounce" />
              <div className="absolute inset-0 bg-red-600/20 blur-2xl rounded-full animate-pulse"></div>
           </div>
           <p className="text-[var(--text-secondary)] font-black uppercase tracking-widest text-xs animate-pulse">Manifesting Nightmare...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 flex items-center gap-4 font-bold text-sm">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {story && !loading && (
        <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] animate-in slide-in-from-bottom-4 duration-700 shadow-xl shadow-black/5">
          <div className="p-8 md:p-12 space-y-10">
            <header className="space-y-6 text-center border-b-2 border-[var(--border-color)] pb-10">
              <div className="flex justify-center text-[var(--border-color)]">
                 <Quote size={48} fill="currentColor" />
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-[var(--text-primary)] leading-tight uppercase tracking-tighter">
                {story.title}
              </h1>
              <div className="h-1 w-24 bg-red-600 mx-auto"></div>
            </header>

            <div className="prose prose-lg max-w-none">
              {story.content.split('\n\n').map((para, i) => (
                para.trim() && (
                  <p key={i} className="text-[var(--text-primary)] leading-loose font-medium mb-6 whitespace-pre-wrap">
                    {para.trim()}
                  </p>
                )
              ))}
            </div>

            <footer className="pt-8 border-t-2 border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-4">
               <div className="flex items-center gap-2 text-[var(--text-secondary)] text-xs font-black uppercase tracking-widest">
                  <BookOpen size={14} />
                  <span>Source: sicreepy.blogspot.com</span>
               </div>
               <a 
                href={story.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-600 hover:text-red-700 text-xs font-black uppercase tracking-widest underline decoration-2 underline-offset-4"
               >
                 Read Original
               </a>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
