import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Book, Search, Play, Volume2, ArrowLeft, Pause, Loader2 } from 'lucide-react';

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
      const { data } = await axios.get('/api/quran/surah');
      setSurahList(data);
    } catch (err) {
      console.error(err);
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

  const filteredSurahs = surahList.filter(s => 
    s.transliteration.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toString().includes(search)
  );

  if (loading) {
    return <div className="text-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div></div>;
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Book className="text-emerald-500" size={32} />
            Al-Qur'an Online
          </h2>
          <p className="text-gray-400">Sumber: equran.id</p>
        </div>
        {selectedSurah && (
          <button 
            onClick={() => { 
              if (audioRef.current) audioRef.current.pause();
              setPlayingUrl(null);
              setSelectedSurah(null); 
              setSurahDetail(null); 
            }}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} /> Kembali
          </button>
        )}
      </div>

      {!selectedSurah ? (
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text" 
              placeholder="Cari surat (contoh: Al-Fatihah atau 1)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 pl-12 pr-4 focus:border-emerald-500 focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSurahs.map((surah) => (
              <button 
                key={surah.id}
                onClick={() => fetchSurahDetail(surah.id)}
                className="flex items-center p-4 bg-gray-950 border border-gray-800 rounded-xl hover:border-emerald-500 hover:bg-gray-900 transition-all text-left group"
              >
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center font-bold text-emerald-500 border border-gray-800 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  {surah.id}
                </div>
                <div className="ml-4 flex-1">
                  <div className="font-bold text-white">{surah.transliteration}</div>
                  <div className="text-xs text-gray-500">{surah.translation} • {surah.total_verses} Ayat</div>
                </div>
                <div className="text-2xl font-arabic text-emerald-500">
                   {surah.name}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {detailLoading ? (
            <div className="text-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div></div>
          ) : surahDetail && (
            <>
              <div className="bg-gradient-to-r from-emerald-900/20 to-teal-900/20 border border-emerald-500/30 p-8 rounded-3xl text-center space-y-4 relative overflow-hidden">
                <div className="relative z-10 space-y-4">
                    <h1 className="text-5xl font-arabic text-emerald-400">{surahDetail.name}</h1>
                    <div className="text-2xl font-bold text-white">{surahDetail.transliteration}</div>
                    <div className="text-gray-400">{surahDetail.translation} • {surahDetail.total_verses} Ayat</div>
                    
                    <div className="flex justify-center pt-4">
                        <button 
                            onClick={() => toggleAudio(surahDetail.audioFull)}
                            className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-emerald-500/20"
                        >
                            {playingUrl === surahDetail.audioFull ? (
                                <><Pause size={20} fill="currentColor" /> Stop Murottal</>
                            ) : (
                                <><Play size={20} fill="currentColor" /> Putar Murottal</>
                            )}
                        </button>
                    </div>

                    {surahDetail.id !== 1 && surahDetail.id !== 9 && (
                        <div className="pt-10 text-4xl font-arabic text-white">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</div>
                    )}
                </div>
              </div>

              <div className="space-y-6">
                {surahDetail.verses.map((verse) => (
                  <div key={verse.verse_number} className="bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 space-y-6 hover:border-gray-700 transition-colors">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex flex-col gap-2">
                         <div className="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center font-bold border border-emerald-500/20">
                           {verse.verse_number}
                         </div>
                         {verse.audio && (
                            <button 
                                onClick={() => toggleAudio(verse.audio)}
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border ${
                                    playingUrl === verse.audio 
                                    ? 'bg-emerald-500 text-white border-emerald-400' 
                                    : 'bg-gray-900 hover:bg-gray-800 text-gray-400 hover:text-emerald-500 border-gray-800'
                                }`}
                                title="Play Audio"
                            >
                                {playingUrl === verse.audio ? (
                                    audioLoading ? <Loader2 size={16} className="animate-spin" /> : <Pause size={16} fill="currentColor" />
                                ) : (
                                    <Play size={16} fill="currentColor" />
                                )}
                            </button>
                         )}
                      </div>
                      <div className="flex-1 text-right text-3xl md:text-4xl font-arabic leading-loose text-white">
                        {verse.arab}
                      </div>
                    </div>
                    <div className="space-y-2">
                       <div className="text-emerald-400 italic text-sm font-medium">{verse.latin}</div>
                       <div className="text-gray-300 leading-relaxed">{verse.translation}</div>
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

