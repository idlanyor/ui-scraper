import { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, MapPin, Clock, AlertTriangle } from 'lucide-react';

export default function BmkgEarthquake() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEarthquake();
  }, []);

  const fetchEarthquake = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/bmkg/earthquake');
      if (data.error) throw new Error(data.error);
      setData(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch earthquake data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center text-[var(--text-secondary)]">Loading earthquake data...</div>;
  if (error) return <div className="p-10 text-center text-red-500 font-bold">{error}</div>;

  const gempa = data?.Infogempa?.gempa;

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Activity className="text-red-600" size={36} />
            Info Gempa Terkini
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Sumber: BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)</p>
        </div>
      </div>

      {gempa && (
        <div className="bg-[var(--bg-primary)] border-4 border-red-500 p-8 md:p-12 relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-red-500 text-white p-4 text-center min-w-[100px]">
                            <div className="text-4xl font-black">{gempa.Magnitude}</div>
                            <div className="text-xs uppercase font-bold tracking-wider">Magnitude</div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[var(--text-secondary)] font-bold text-sm uppercase tracking-wider">
                                <Clock size={16} /> {gempa.Tanggal} - {gempa.Jam}
                            </div>
                            <div className="flex items-center gap-2 text-[var(--text-primary)] font-black text-xl">
                                <MapPin size={24} className="text-red-500" /> {gempa.Wilayah}
                            </div>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-[var(--bg-secondary)] p-4 border border-[var(--border-color)]">
                            <div className="text-[var(--text-secondary)] text-xs uppercase font-bold">Lintang</div>
                            <div className="text-[var(--text-primary)] font-black text-lg">{gempa.Lintang}</div>
                        </div>
                        <div className="bg-[var(--bg-secondary)] p-4 border border-[var(--border-color)]">
                            <div className="text-[var(--text-secondary)] text-xs uppercase font-bold">Bujur</div>
                            <div className="text-[var(--text-primary)] font-black text-lg">{gempa.Bujur}</div>
                        </div>
                        <div className="bg-[var(--bg-secondary)] p-4 border border-[var(--border-color)]">
                            <div className="text-[var(--text-secondary)] text-xs uppercase font-bold">Kedalaman</div>
                            <div className="text-[var(--text-primary)] font-black text-lg">{gempa.Kedalaman}</div>
                        </div>
                        <div className="bg-[var(--bg-secondary)] p-4 border border-[var(--border-color)] col-span-2 md:col-span-1">
                            <div className="text-[var(--text-secondary)] text-xs uppercase font-bold">Potensi</div>
                            <div className="text-[var(--text-primary)] font-black text-lg">{gempa.Potensi}</div>
                        </div>
                    </div>

                    {gempa.Shakemap && (
                         <div className="mt-4">
                             <div className="text-[var(--text-secondary)] text-xs uppercase font-bold mb-2">Shake Map</div>
                             <img 
                                src={`https://data.bmkg.go.id/DataMKG/TEWS/${gempa.Shakemap}`} 
                                alt="Shake Map" 
                                className="w-full max-w-sm border-2 border-[var(--border-color)]"
                             />
                         </div>
                    )}
                </div>

                <div className="absolute right-0 top-0 opacity-5 pointer-events-none p-10">
                    <AlertTriangle size={400} />
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
