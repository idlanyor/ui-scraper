import { useState } from 'react';
import axios from 'axios';
import { MapPin, Navigation, Search, Info, Globe } from 'lucide-react';

export default function ReverseGeocoding() {
  const [coords, setCoords] = useState({ lat: '', lon: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleReverse = async (e) => {
    if (e) e.preventDefault();
    if (!coords.lat || !coords.lon) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data } = await axios.get(`/api/bmkg/reverse?lat=${coords.lat}&lon=${coords.lon}`);
      setResult(data);
    } catch (err) {
      setError('Failed to resolve coordinates. Ensure they are within Indonesia.');
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const newCoords = { lat: pos.coords.latitude.toString(), lon: pos.coords.longitude.toString() };
        setCoords(newCoords);
        // Automatically trigger search
        fetchReverse(newCoords.lat, newCoords.lon);
      },
      (err) => {
        setError('Permission denied or location unavailable');
        setLoading(false);
      }
    );
  };

  const fetchReverse = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/bmkg/reverse?lat=${lat}&lon=${lon}`);
      setResult(data);
    } catch (err) {
      setError('Failed to resolve coordinates');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <Globe className="text-blue-500" size={36} />
             Reverse Geocoding
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Convert coordinates to Indonesian administrative areas.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <form onSubmit={handleReverse} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Latitude</label>
              <input 
                type="text" 
                placeholder="-6.175"
                value={coords.lat}
                onChange={(e) => setCoords({...coords, lat: e.target.value})}
                className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-3 text-[var(--text-primary)] focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Longitude</label>
              <input 
                type="text" 
                placeholder="106.827"
                value={coords.lon}
                onChange={(e) => setCoords({...coords, lon: e.target.value})}
                className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-3 text-[var(--text-primary)] focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
            
            <div className="flex gap-2 pt-2">
              <button 
                type="submit"
                disabled={loading || !coords.lat || !coords.lon}
                className="flex-1 bg-blue-600 text-white font-black uppercase tracking-widest text-xs py-4 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
              >
                <Search size={16} /> Search
              </button>
              <button 
                type="button"
                onClick={useCurrentLocation}
                className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-4 hover:border-blue-500 transition-all"
                title="Use My Location"
              >
                <Navigation size={16} />
              </button>
            </div>
          </form>

          <div className="bg-blue-500/5 border-l-4 border-blue-500 p-4">
            <div className="flex gap-3">
              <Info className="text-blue-500 shrink-0" size={20} />
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
                This tool uses the BMKG administration database. It is optimized for Indonesian territory.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center gap-4 bg-[var(--bg-primary)] border-2 border-dashed border-[var(--border-color)]">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent animate-spin rounded-full" />
              <span className="font-black uppercase tracking-widest text-[10px] text-[var(--text-secondary)]">Resolving Location</span>
            </div>
          ) : error ? (
            <div className="h-64 flex items-center justify-center bg-red-500/5 border-2 border-dashed border-red-500/20 p-8 text-center">
              <p className="text-red-500 font-bold">{error}</p>
            </div>
          ) : result ? (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] overflow-hidden">
                <div className="bg-blue-600 p-6 flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-black uppercase tracking-tighter text-xl leading-none">Location Resolved</h3>
                    <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-1">Coordinates: {coords.lat}, {coords.lon}</p>
                  </div>
                </div>
                
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] mb-1">Province</p>
                      <p className="text-2xl font-black text-[var(--text-primary)] uppercase tracking-tighter">{result.provinsi || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] mb-1">City / Regency</p>
                      <p className="text-xl font-bold text-[var(--text-primary)]">{result.kotkab || 'N/A'}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] mb-1">District (Kecamatan)</p>
                      <p className="text-xl font-bold text-[var(--text-primary)]">{result.kecamatan || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] mb-1">Village (Desa/Kelurahan)</p>
                      <p className="text-xl font-bold text-[var(--text-primary)]">{result.desa || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] p-4 flex justify-between items-center px-8">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest">Administrative Code: {result.adm4 || result.adm3 || result.adm2 || result.adm1}</span>
                   </div>
                   <span className="text-[10px] font-bold text-[var(--text-secondary)] italic">Accuracy: {result.distance ? `${result.distance}m` : 'Direct Hit'}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center p-8 bg-[var(--bg-secondary)] border-2 border-dashed border-[var(--border-color)] opacity-50">
              <MapPin size={48} className="text-[var(--text-secondary)] mb-4" />
              <p className="font-bold text-[var(--text-primary)] uppercase tracking-widest text-sm">Waiting for Coordinates</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">Enter latitude and longitude to resolve location</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
