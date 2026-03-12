import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Book, Search, Play, ArrowLeft, Pause, Loader2 } from 'lucide-react';

export default function Quran() {
  const [surahList, setSurahList] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [surahDetail, setSurahDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [search, setSearch] = useState('');
  
  // Audio state
  const [playingUrl, setPlayingUrl] = useState(null);
  const [audioLoading, setAudioLoading] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    fetchSurahList();
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = (url) => {
    if (playingUrl === url) {
      audioRef.current.pause();
      setPlayingUrl(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setAudioLoading(true);
      const newAudio = new Audio(url);
      audioRef.current = newAudio;
      setPlayingUrl(url);

      newAudio.play().then(() => {
        setAudioLoading(false);
      }).catch(err => {
        console.error("Playback failed:", err);
        setAudioLoading(false);
        setPlayingUrl(null);
      });

      newAudio.onended = () => {
        setPlayingUrl(null);
      };
    }
  };

  const fetchSurahList = async () => {
    try {
      const { data } = await axios.get('/api/quran');
      if (Array.isArray(data)) {
        setSurahList(data);
      } else {
        console.error('Data is not an array:', data);
        setSurahList([]);
      }
    } catch (err) {
      console.error(err);
      setSurahList([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSurahDetail = async (id) => {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayingUrl(null);
    }
    setDetailLoading(true);
    try {
      const { data } = await axios.get(`/api/quran/surah/${id}`);
      setSurahDetail(data);
      setSelectedSurah(id);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  const filteredSurahs = Array.isArray(surahList) ? surahList.filter(s => 
    s.transliteration.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toString().includes(search)
  ) : [];

  if (loading) {
    return (
      <div className="text-center py-20 flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent animate-spin" />
        <span className="font-black uppercase tracking-widest text-xs">Loading Scripture</span>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Book className="text-emerald-600" size={36} />
            Al-Qur'an
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Digital scripture exploration system.</p>
        </div>
        {selectedSurah && (
          <button 
            onClick={() => { 
              if (audioRef.current) audioRef.current.pause();
              setPlayingUrl(null);
              setSelectedSurah(null); 
              setSurahDetail(null); 
            }}
            className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 font-black uppercase tracking-widest text-[10px] hover:opacity-90 transition-all"
          >
            <ArrowLeft size={16} /> Return to Index
          </button>
        )}
      </div>

      {!selectedSurah ? (
        <div className="space-y-8">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Search by chapter name or number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-5 pl-14 text-[var(--text-primary)] focus:outline-none focus:border-emerald-600 transition-all font-medium"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSurahs.map((surah) => (
              <button 
                key={surah.id}
                onClick={() => fetchSurahDetail(surah.id)}
                className="flex items-center p-6 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] hover:border-emerald-600 transition-all text-left group"
              >
                <div className="w-12 h-12 border-2 border-[var(--border-color)] flex items-center justify-center font-black text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all">
                  {surah.id}
                </div>
                <div className="ml-5 flex-1">
                  <div className="font-black text-sm uppercase tracking-tight text-[var(--text-primary)]">{surah.transliteration}</div>
                  <div className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mt-0.5">{surah.translation}</div>
                </div>
                <div className="text-3xl font-arabic text-emerald-600 group-hover:scale-110 transition-transform">
                   {surah.name}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-10 animate-in slide-in-from-bottom-8 duration-700">
          {detailLoading ? (
            <div className="text-center py-20 flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent animate-spin" />
              <span className="font-black uppercase tracking-widest text-xs">Accessing Data</span>
            </div>
          ) : surahDetail && (
            <>
              <div className="bg-[var(--bg-primary)] border-4 border-emerald-600 p-10 text-center space-y-6 relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                    <h1 className="text-6xl font-arabic text-emerald-600">{surahDetail.name}</h1>
                    <div>
                      <div className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)]">{surahDetail.transliteration}</div>
                      <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-[0.4em] mt-2">{surahDetail.translation} • {surahDetail.total_verses} Verses</div>
                    </div>
                    
                    <div className="flex justify-center pt-4">
                        <button 
                            onClick={() => toggleAudio(surahDetail.audioFull)}
                            className="flex items-center gap-3 bg-emerald-600 text-white px-10 py-4 font-black uppercase tracking-widest text-xs hover:opacity-90 transition-all shadow-lg shadow-emerald-600/20"
                        >
                            {playingUrl === surahDetail.audioFull ? (
                                <><Pause size={18} fill="currentColor" /> Terminate Audio</>
                            ) : (
                                <><Play size={18} fill="currentColor" /> Activate Audio</>
                            )}
                        </button>
                    </div>

                    {surahDetail.id !== 1 && surahDetail.id !== 9 && (
                        <div className="pt-10 text-5xl font-arabic text-[var(--text-primary)]">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</div>
                    )}
                </div>
              </div>

              <div className="space-y-4">
                {surahDetail.verses.map((verse) => (
                  <div key={verse.verse_number} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 md:p-12 space-y-10 hover:border-emerald-600 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                      <div className="flex flex-row md:flex-col gap-4">
                         <div className="w-12 h-12 border-2 border-emerald-600 text-emerald-600 flex items-center justify-center font-black text-sm">
                           {verse.verse_number}
                         </div>
                         {verse.audio && (
                            <button 
                                onClick={() => toggleAudio(verse.audio)}
                                className={`w-12 h-12 border-2 flex items-center justify-center transition-all ${
                                    playingUrl === verse.audio 
                                    ? 'bg-emerald-600 text-white border-emerald-600' 
                                    : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-emerald-600 hover:text-emerald-600'
                                }`}
                            >
                                {playingUrl === verse.audio ? (
                                    audioLoading ? <Loader2 size={16} className="animate-spin" /> : <Pause size={18} fill="currentColor" />
                                ) : (
                                    <Play size={18} fill="currentColor" />
                                )}
                            </button>
                         )}
                      </div>
                      <div className="flex-1 text-right text-4xl md:text-5xl font-arabic leading-[1.8] text-[var(--text-primary)]">
                        {verse.arab}
                      </div>
                    </div>
                    <div className="space-y-4 pt-6 border-t-2 border-[var(--border-color)]">
                       <div className="text-emerald-600 font-bold text-sm tracking-tight">{verse.latin}</div>
                       <div className="text-[var(--text-primary)] leading-relaxed font-medium">{verse.translation}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

