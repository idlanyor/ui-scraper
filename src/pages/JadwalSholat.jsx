import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Search, ChevronDown, X, Navigation, Loader2 } from 'lucide-react';

export default function JadwalSholat() {
  const [cityId, setCityId] = useState(14);
  const [cities, setCities] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search/Dropdown state
  const [selectedCityName, setSelectedCityName] = useState('JAKARTA');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Location state
  const [locLoading, setLocLoading] = useState(false);

  useEffect(() => {
    fetchCities();
    
    // Click outside listener
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isDropdownOpen && searchInputRef.current) {
        // slight delay to ensure render
        setTimeout(() => searchInputRef.current.focus(), 50);
    }
  }, [isDropdownOpen]);

  useEffect(() => {
    fetchSchedule();
  }, [cityId]);

  const fetchCities = async () => {
    try {
      const { data } = await axios.get('/api/jadwal-sholat/cities');
      if (Array.isArray(data)) {
        setCities(data);
        // Set initial name for default ID 14
        const defaultCity = data.find(c => c.id === 14);
        if (defaultCity) {
            setSelectedCityName(defaultCity.name);
        }
      }
    } catch (err) {
      console.error('Failed to fetch cities', err);
    } finally {
      setCitiesLoading(false);
    }
  };

  const fetchSchedule = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/jadwal-sholat?cityId=${cityId}`);
      if (Array.isArray(data)) {
        setSchedule(data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCitySelect = (city) => {
    setCityId(city.id);
    setSelectedCityName(city.name);
    setIsDropdownOpen(false);
    setSearchTerm(''); // Reset search when closed/selected
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setLocLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          // Use the existing BMKG endpoint for reverse geocoding as it provides administrative data
          const { data } = await axios.get(`/api/bmkg/reverse?lat=${latitude}&lon=${longitude}`);
          
          if (data && data.kotkab) {
            const userCityRaw = data.kotkab.toUpperCase().replace(/^(KOTA|KABUPATEN)\s+/, '');
            
            // Try to find a match in the cities list
            // 1. Exact match
            let matchedCity = cities.find(c => c.name.toUpperCase() === userCityRaw);
            
            // 2. Includes match (if exact fails)
            if (!matchedCity) {
                matchedCity = cities.find(c => c.name.toUpperCase().includes(userCityRaw));
            }

            if (matchedCity) {
                handleCitySelect(matchedCity);
            } else {
                alert(`Location found (${userCityRaw}) but not in our database.`);
            }
          }
        } catch (err) {
          console.error('Location error:', err);
          alert('Failed to resolve your location');
        } finally {
          setLocLoading(false);
        }
      },
      (err) => {
        console.error('Geolocation permission error:', err);
        setLocLoading(false);
        if (err.code === 1) {
            alert('Location permission denied. Please enable location services.');
        } else {
            alert('Unable to retrieve location.');
        }
      }
    );
  };

  const today = new Date().toLocaleDateString('id-ID', { day: '2-digit' });

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <Calendar className="text-emerald-600" size={36} />
             Prayer Schedule
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Monthly prayer times by city.</p>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
            <div className="flex-1 md:w-80 relative" ref={dropdownRef}>
                {/* Dropdown Trigger Button */}
                <button 
                    onClick={() => !citiesLoading && setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between bg-[var(--bg-primary)] border-2 border-[var(--border-color)] hover:border-emerald-500 transition-colors"
                    disabled={citiesLoading}
                >
                    <div className="flex items-center flex-1 overflow-hidden">
                        <div className="bg-[var(--bg-secondary)] px-4 py-3 border-r-2 border-[var(--border-color)] flex-shrink-0">
                            <MapPin className="text-[var(--text-secondary)]" size={20} />
                        </div>
                        <span className="px-4 py-3 font-bold text-[var(--text-primary)] truncate block w-full text-left">
                            {citiesLoading ? "Loading cities..." : selectedCityName}
                        </span>
                    </div>
                    <div className="pr-4 text-[var(--text-secondary)] flex-shrink-0">
                        {citiesLoading ? (
                             <div className="w-5 h-5 border-2 border-[var(--text-secondary)] border-t-transparent animate-spin rounded-full"/>
                        ) : (
                            <ChevronDown size={20} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        )}
                    </div>
                </button>

                {/* Dropdown Content */}
                {isDropdownOpen && !citiesLoading && (
                    <div className="absolute z-50 w-full top-full left-0 mt-2 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        {/* Search Input Inside Dropdown */}
                        <div className="p-2 border-b-2 border-[var(--border-color)] bg-[var(--bg-secondary)]">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
                                <input 
                                    ref={searchInputRef}
                                    type="text"
                                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded py-2 pl-9 pr-3 text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
                                    placeholder="Search city..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* City List */}
                        <div className="max-h-60 overflow-y-auto">
                            {filteredCities.length > 0 ? (
                                filteredCities.map(city => (
                                    <div 
                                        key={city.id} 
                                        className={`px-4 py-3 hover:bg-[var(--bg-secondary)] cursor-pointer border-b border-[var(--border-color)] last:border-0 font-bold text-[var(--text-primary)] text-sm flex justify-between items-center ${city.id === parseInt(cityId) ? 'bg-emerald-600/10 text-emerald-600' : ''}`}
                                        onClick={() => handleCitySelect(city)}
                                    >
                                        <span>{city.name}</span>
                                        {city.id === parseInt(cityId) && <div className="w-2 h-2 rounded-full bg-emerald-600"></div>}
                                    </div>
                                ))
                            ) : (
                                <div className="px-4 py-8 text-center text-[var(--text-secondary)]">
                                    <p className="font-bold">No city found</p>
                                    <p className="text-xs mt-1">Try a different keyword</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <button 
                onClick={handleUseLocation}
                disabled={locLoading || citiesLoading}
                className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] px-4 py-3 hover:border-emerald-500 transition-all disabled:opacity-50 flex-shrink-0"
                title="Use My Location"
            >
                {locLoading ? <Loader2 size={20} className="animate-spin text-emerald-500" /> : <Navigation size={20} />}
            </button>
        </div>
      </div>

      {loading && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent animate-spin" />
          <span className="font-black uppercase tracking-widest text-xs">Loading Data</span>
        </div>
      )}
      
      {error && <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto border-2 border-[var(--border-color)] bg-[var(--bg-primary)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-[10px] font-black uppercase tracking-widest border-b-2 border-[var(--border-color)]">
                <th className="p-4 whitespace-nowrap">Date</th>
                <th className="p-4 whitespace-nowrap">Imsak</th>
                <th className="p-4 whitespace-nowrap">Subuh</th>
                <th className="p-4 whitespace-nowrap">Terbit</th>
                <th className="p-4 whitespace-nowrap">Dhuha</th>
                <th className="p-4 whitespace-nowrap text-yellow-600">Dzuhur</th>
                <th className="p-4 whitespace-nowrap">Ashar</th>
                <th className="p-4 whitespace-nowrap text-orange-600">Maghrib</th>
                <th className="p-4 whitespace-nowrap">Isya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {schedule.map((day, idx) => (
                <tr key={idx} className={`hover:bg-[var(--bg-secondary)] transition-colors ${day.tanggal.includes(today.split(' ')[0]) ? 'bg-emerald-600/10' : ''}`}>
                  <td className="p-4 font-black text-[var(--text-primary)] whitespace-nowrap">{day.tanggal}</td>
                  <td className="p-4 font-mono font-medium text-[var(--text-secondary)] whitespace-nowrap">{day.imsak}</td>
                  <td className="p-4 font-mono font-medium text-[var(--text-secondary)] whitespace-nowrap">{day.subuh}</td>
                  <td className="p-4 font-mono font-medium text-[var(--text-secondary)] whitespace-nowrap">{day.terbit}</td>
                  <td className="p-4 font-mono font-medium text-[var(--text-secondary)] whitespace-nowrap">{day.dhuha}</td>
                  <td className="p-4 font-mono font-bold text-yellow-600 whitespace-nowrap">{day.dzuhur}</td>
                  <td className="p-4 font-mono font-medium text-[var(--text-secondary)] whitespace-nowrap">{day.ashar}</td>
                  <td className="p-4 font-mono font-bold text-orange-600 whitespace-nowrap">{day.maghrib}</td>
                  <td className="p-4 font-mono font-medium text-[var(--text-secondary)] whitespace-nowrap">{day.isya}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
