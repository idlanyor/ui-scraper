import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';

export default function JadwalSholat() {
  const [cityId, setCityId] = useState(14);
  const [cities, setCities] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCities();
  }, []);

  useEffect(() => {
    fetchSchedule();
  }, [cityId]);

  const fetchCities = async () => {
    try {
      const { data } = await axios.get('/api/jadwal-sholat/cities');
      if (Array.isArray(data)) {
        setCities(data);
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

  const today = new Date().toLocaleDateString('id-ID', { day: '2-digit' });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
           <h2 className="text-3xl font-bold">Jadwal Sholat</h2>
           <p className="text-gray-400">Jadwal sholat bulanan berdasarkan kota</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-gray-900 p-2 rounded-xl border border-gray-800 w-full md:w-auto">
            <span className="text-gray-400 text-sm ml-2 font-bold uppercase">Pilih Kota:</span>
            <select 
              className="bg-gray-800 border-none text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer flex-1 md:w-64"
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              disabled={citiesLoading}
            >
              {citiesLoading ? (
                <option>Loading cities...</option>
              ) : (
                cities.map(city => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))
              )}
            </select>
        </div>
      </div>

      {loading && <div className="text-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div><p className="mt-4 text-gray-400">Loading schedule...</p></div>}
      
      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-xl border border-gray-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-950 text-gray-400 text-sm uppercase tracking-wider">
                <th className="p-4 border-b border-gray-800">Tanggal</th>
                <th className="p-4 border-b border-gray-800">Imsak</th>
                <th className="p-4 border-b border-gray-800">Subuh</th>
                <th className="p-4 border-b border-gray-800">Terbit</th>
                <th className="p-4 border-b border-gray-800">Dhuha</th>
                <th className="p-4 border-b border-gray-800">Dzuhur</th>
                <th className="p-4 border-b border-gray-800">Ashar</th>
                <th className="p-4 border-b border-gray-800">Maghrib</th>
                <th className="p-4 border-b border-gray-800">Isya</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {schedule.map((day, idx) => (
                <tr key={idx} className={`border-b border-gray-800 hover:bg-gray-800/50 transition-colors ${day.tanggal.includes(today.split(' ')[0]) ? 'bg-green-900/20' : ''}`}>
                  <td className="p-4 font-medium text-white">{day.tanggal}</td>
                  <td className="p-4">{day.imsak}</td>
                  <td className="p-4">{day.subuh}</td>
                  <td className="p-4">{day.terbit}</td>
                  <td className="p-4">{day.dhuha}</td>
                  <td className="p-4 font-bold text-yellow-500">{day.dzuhur}</td>
                  <td className="p-4">{day.ashar}</td>
                  <td className="p-4 font-bold text-orange-500">{day.maghrib}</td>
                  <td className="p-4">{day.isya}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
