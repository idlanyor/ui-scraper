import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Hls from 'hls.js/dist/hls.light.js';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, AlertCircle } from 'lucide-react';

export default function DensTvDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLowQuality, setIsLowQuality] = useState(false);

  useEffect(() => {
    fetchChannel();
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [id]);

  // Init player when channel is loaded or quality changes
  useEffect(() => {
    if (channel && !loading && videoRef.current) {
      initPlayer(channel.streamUrl);
    }
  }, [channel, isLowQuality, loading]);

  const fetchChannel = async () => {
    try {
      setLoading(true);
      // Currently using the list endpoint and filtering. 
      // ideally we would have a single item endpoint.
      const { data } = await axios.get('/api/denstv/live');
      if (data.status) {
        const found = data.data.find(ch => String(ch.id) === id);
        if (found) {
          setChannel(found);
          // initPlayer call removed from here
        } else {
          setError('Channel not found');
        }
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const initPlayer = (url) => {
    if (!videoRef.current) return;

    if (Hls.isSupported()) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
      
      const config = {
        //Buffer settings for stability
        maxBufferLength: 30, // 30 seconds buffer
        maxMaxBufferLength: 60,
        enableWorker: true,
        lowLatencyMode: false, // Disable low latency for better stability
        backBufferLength: 90,
      };

      // If Low Quality mode is on, force start at lowest level and auto-cap
      if (isLowQuality) {
        config.startLevel = 0; // Usually the lowest quality
        config.autoStartLoad = true;
      }

      const hls = new Hls(config);
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(videoRef.current);
      
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        // If Low Quality mode, limit the max level to index 0 or 1 (low res)
        if (isLowQuality && hls.levels.length > 1) {
           hls.currentLevel = 0; // Force lowest
           // Or set autoLevelCapping to limit max resolution
           hls.autoLevelCapping = 0;
        } else {
           hls.autoLevelCapping = -1; // Auto
        }

        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch(e => {
            console.log("Autoplay prevented", e);
            setIsPlaying(false);
            setIsMuted(true); // Mute if autoplay failed
            videoRef.current.muted = true;
            videoRef.current.play().catch(err => console.error("Muted play failed", err));
          });
        }
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            console.error("HLS Error", data);
            setError(`Stream Error: ${data.type} - ${data.details}`);
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hls.recoverMediaError();
                break;
              default:
                hls.destroy();
                break;
            }
          }
      });
    } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
      videoRef.current.src = url;
      videoRef.current.addEventListener('loadedmetadata', () => {
        videoRef.current.play().catch(e => console.log("Native autoplay prevented", e));
        setIsPlaying(true);
      });
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent animate-spin mb-4" />
        <p className="text-[var(--text-secondary)] font-bold tracking-widest text-xs uppercase">Loading Stream...</p>
      </div>
    );
  }

  if (error || !channel) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <AlertCircle className="text-red-500 w-16 h-16" />
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Channel Not Found</h2>
        <p className="text-[var(--text-secondary)]">{error || "The requested channel could not be loaded."}</p>
        <button 
          onClick={() => navigate('/denstv-live')}
          className="mt-4 px-6 py-2 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] hover:border-teal-500 text-[var(--text-primary)] font-bold uppercase tracking-wider text-xs transition-colors"
        >
          Back to List
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <button 
        onClick={() => navigate('/denstv-live')}
        className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-teal-500 transition-colors font-bold uppercase tracking-wider text-xs"
      >
        <ArrowLeft size={16} /> Back to Channels
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden border-2 border-[var(--border-color)] shadow-2xl group">
            <video 
              ref={videoRef}
              className="w-full h-full object-contain"
              playsInline
              muted={isMuted} // Controlled by state
            />
            
            {/* Custom Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <div className="flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <button onClick={togglePlay} className="text-white hover:text-teal-400 transition-colors">
                    {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                  </button>
                  <button onClick={toggleMute} className="text-white hover:text-teal-400 transition-colors">
                    {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                  </button>
                  <button 
                    onClick={() => setIsLowQuality(!isLowQuality)} 
                    className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border transition-all ${isLowQuality ? 'bg-teal-600 border-teal-600 text-white' : 'border-white/50 text-white hover:bg-white/20'}`}
                    title="Toggle Low Quality (Smoother)"
                  >
                    {isLowQuality ? 'SD' : 'HD'}
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                    <span className="text-white font-black text-xs uppercase tracking-widest">Live</span>
                  </div>
                </div>
                <button onClick={toggleFullscreen} className="text-white hover:text-teal-400 transition-colors">
                  <Maximize size={24} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight text-[var(--text-primary)]">{channel.name}</h1>
              <span className="inline-block mt-2 px-3 py-1 bg-teal-500/10 text-teal-500 border border-teal-500/20 text-[10px] font-black uppercase tracking-widest rounded">
                {channel.category}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 rounded-lg">
            <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-secondary)] mb-4 border-b-2 border-[var(--border-color)] pb-2">
              Channel Info
            </h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-[var(--bg-secondary)] rounded-md border-2 border-[var(--border-color)] p-2 flex items-center justify-center">
                <img src={channel.image} alt={channel.name} className="w-full h-full object-contain" />
              </div>
              <div>
                <p className="text-xs text-[var(--text-secondary)] font-bold uppercase">ID: {channel.id}</p>
                <p className="text-xs text-[var(--text-secondary)] font-bold uppercase mt-1">Slug: {channel.slug}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {channel.description || "No description available for this channel."}
              </p>
            </div>
          </div>

          <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-4 rounded-lg">
             <div className="flex items-center gap-3 text-yellow-500 text-xs font-bold bg-yellow-500/5 p-3 border border-yellow-500/20 rounded">
               <AlertCircle size={16} />
               <p>If playback fails, the stream might be geo-blocked or offline.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
