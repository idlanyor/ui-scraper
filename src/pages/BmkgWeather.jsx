import { useState, useEffect } from 'react';
import axios from 'axios';
import { Cloud, Search, MapPin, Wind, Droplets, Thermometer, Sun, Navigation, Loader2 } from 'lucide-react';

export default function BmkgWeather() {
  const [query, setQuery] = useState('Jakarta');
  const [results, setResults] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Default search for Jakarta if no location selected
    if (!selectedLocation) {
      handleSearch('Jakarta');
    }
  }, []);

  const handleSearch = async (q) => {
    if (!q) return;
    setSearchLoading(true);
    try {
      const { data } = await axios.get(`/api/bmkg/search?q=${q}`);
      if (Array.isArray(data)) {
        setResults(data);
        if (data.length > 0 && !selectedLocation) {
          handleSelectLocation(data[0]);
        }
      } else {
        setResults([]);
      }
    } catch (err) {
      console.error('Search failed', err);
      setResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLocLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          // Use reverse geocode to get administrative info
          const { data } = await axios.get(`/api/bmkg/reverse?lat=${latitude}&lon=${longitude}`);
          
          if (data) {
            setSelectedLocation(data);
            setQuery(data.desa || data.kecamatan || data.kotkab);
            // Fetch weather
            await fetchWeather(latitude, longitude);
          }
        } catch (err) {
          setError('Failed to resolve your location');
        } finally {
          setLocLoading(false);
        }
      },
      (err) => {
        setError('Permission denied or location unavailable');
        setLocLoading(false);
      }
    );
  };

  const fetchWeather = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/bmkg/weather?lat=${lat}&lon=${lon}`);
      setWeather(data);
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectLocation = async (loc) => {
    setSelectedLocation(loc);
    setResults([]);
    setQuery(loc.desa || loc.kecamatan || loc.kotkab);
    await fetchWeather(loc.lat, loc.lon);
  };

  const formatTime = (isoString) => {
    return new Date(isoString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <Cloud className="text-sky-500" size={36} />
             BMKG Weather
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Real-time weather data from BMKG.</p>
        </div>
        
        <div className="relative w-full md:w-[28rem] flex gap-2">
          <div className="flex items-center bg-[var(--bg-primary)] border-2 border-[var(--border-color)] flex-1 relative">
              <div className="bg-[var(--bg-secondary)] px-4 py-3 border-r-2 border-[var(--border-color)]">
                  {searchLoading ? <Loader2 className="text-sky-500 animate-spin" size={20} /> : <Search className="text-[var(--text-secondary)]" size={20} />}
              </div>
              <input 
                type="text"
                className="bg-[var(--bg-primary)] text-[var(--text-primary)] font-bold px-4 py-3 focus:outline-none flex-1 w-full"
                placeholder="Search location..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (e.target.value.length > 2) handleSearch(e.target.value);
                }}
              />
              
              {results.length > 0 && (
                <div className="absolute z-10 w-full top-full left-0 mt-1 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] shadow-xl max-h-60 overflow-y-auto">
                  {results.map((loc, idx) => (
                    <div 
                      key={idx}
                      className="px-4 py-3 hover:bg-[var(--bg-secondary)] cursor-pointer border-b border-[var(--border-color)] last:border-0"
                      onClick={() => handleSelectLocation(loc)}
                    >
                      <p className="font-bold text-[var(--text-primary)]">{loc.desa || loc.kecamatan}, {loc.kotkab}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{loc.provinsi}</p>
                    </div>
                  ))}
                </div>
              )}
          </div>
          <button 
            onClick={useCurrentLocation}
            disabled={locLoading}
            className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] px-4 py-3 hover:border-sky-500 transition-all disabled:opacity-50"
            title="Use My Location"
          >
            {locLoading ? <Loader2 size={20} className="animate-spin text-sky-500" /> : <Navigation size={20} />}
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent animate-spin" />
          <span className="font-black uppercase tracking-widest text-xs">Fetching Weather</span>
        </div>
      )}
      
      {error && <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold">{error}</div>}

      {!loading && weather && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Weather */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sun size={120} className="text-yellow-500" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-sky-500 mb-4">
                  <MapPin size={18} />
                  <span className="font-black uppercase tracking-tighter">{selectedLocation?.kotkab || 'Jakarta'}</span>
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-7xl font-black tracking-tighter text-[var(--text-primary)]">{weather.current?.cuaca?.t}°</span>
                  <span className="text-2xl font-bold text-[var(--text-secondary)] mb-2">C</span>
                </div>
                <p className="text-xl font-bold text-[var(--text-primary)] mb-6">{weather.current?.cuaca?.weather_desc}</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)]">
                    <Wind size={20} className="text-sky-500" />
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Wind</p>
                      <p className="font-bold text-[var(--text-primary)]">{weather.current?.cuaca?.ws} km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)]">
                    <Droplets size={20} className="text-blue-500" />
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">Humidity</p>
                      <p className="font-bold text-[var(--text-primary)]">{weather.current?.cuaca?.hu}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] mb-2">Detailed Info</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-[var(--border-color)] pb-2">
                  <span className="text-[var(--text-secondary)]">Province</span>
                  <span className="font-bold text-[var(--text-primary)]">{weather.current?.lokasi?.provinsi}</span>
                </div>
                <div className="flex justify-between border-b border-[var(--border-color)] pb-2">
                  <span className="text-[var(--text-secondary)]">Kecamatan</span>
                  <span className="font-bold text-[var(--text-primary)]">{weather.current?.lokasi?.kecamatan}</span>
                </div>
                <div className="flex justify-between border-b border-[var(--border-color)] pb-2">
                  <span className="text-[var(--text-secondary)]">Visibility</span>
                  <span className="font-bold text-[var(--text-primary)]">{weather.current?.cuaca?.vs_text}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Last Update</span>
                  <span className="font-bold text-[var(--text-primary)]">{formatTime(weather.current?.cuaca?.datetime)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Forecast */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
              <div className="bg-[var(--bg-secondary)] p-4 border-b-2 border-[var(--border-color)] flex justify-between items-center">
                <h3 className="font-black uppercase tracking-widest text-sm">Upcoming Forecast</h3>
                <span className="text-[10px] font-bold text-[var(--text-secondary)] italic">Next 24 Hours</span>
              </div>
              <div className="overflow-x-auto">
                <div className="flex divide-x-2 divide-[var(--border-color)]">
                  {weather.forecast?.data?.[0]?.cuaca?.[0]?.slice(0, 12).map((item, idx) => (
                    <div key={idx} className="flex-none w-32 p-6 flex flex-col items-center text-center gap-3 hover:bg-[var(--bg-secondary)] transition-colors">
                      <span className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest">{formatTime(item.datetime)}</span>
                      <img src={item.image} alt={item.weather_desc} className="w-12 h-12" />
                      <div>
                        <p className="text-2xl font-black text-[var(--text-primary)]">{item.t}°</p>
                        <p className="text-[10px] font-bold text-[var(--text-secondary)] mt-1 line-clamp-1">{item.weather_desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden border-2 border-[var(--border-color)]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-[10px] font-black uppercase tracking-widest border-b-2 border-[var(--border-color)]">
                    <th className="p-4">Time</th>
                    <th className="p-4">Weather</th>
                    <th className="p-4 text-center">Temp</th>
                    <th className="p-4 text-center">Humid</th>
                    <th className="p-4 text-center">Wind</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] bg-[var(--bg-primary)]">
                  {weather.forecast?.data?.[0]?.cuaca?.[0]?.slice(0, 8).map((item, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-secondary)] transition-colors">
                      <td className="p-4 font-black text-[var(--text-primary)] whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="text-xs">{formatDate(item.datetime)}</span>
                          <span className="text-sm font-black">{formatTime(item.datetime)}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={item.image} alt="" className="w-8 h-8" />
                          <span className="font-bold text-[var(--text-primary)] text-sm">{item.weather_desc}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center font-mono font-black text-sky-500 text-lg">{item.t}°C</td>
                      <td className="p-4 text-center font-mono font-medium text-[var(--text-secondary)]">{item.hu}%</td>
                      <td className="p-4 text-center font-mono font-medium text-[var(--text-secondary)]">{item.ws} km/h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
