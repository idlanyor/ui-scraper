import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar as CalendarIcon, ChevronLeft, CalendarDays, ChevronRight, Info } from 'lucide-react';

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export default function IndonesianCalendar() {
  const now = new Date();
  const [currentDate, setCurrentDate] = useState({
    month: MONTHS[now.getMonth()],
    year: now.getFullYear()
  });
  const [calendar, setCalendar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCalendar(currentDate.month, currentDate.year);
  }, [currentDate]);

  const fetchCalendar = async (month, year) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/tanggalan/month?month=${month.toLowerCase()}&year=${year}`);
      setCalendar(data);
    } catch (err) {
      setError('Failed to fetch calendar data');
    } finally {
      setLoading(false);
    }
  };

  const handlePrevMonth = () => {
    let monthIndex = MONTHS.indexOf(currentDate.month);
    let year = currentDate.year;
    
    if (monthIndex === 0) {
      monthIndex = 11;
      year--;
    } else {
      monthIndex--;
    }
    
    setCurrentDate({ month: MONTHS[monthIndex], year });
  };

  const handleNextMonth = () => {
    let monthIndex = MONTHS.indexOf(currentDate.month);
    let year = currentDate.year;
    
    if (monthIndex === 11) {
      monthIndex = 0;
      year++;
    } else {
      monthIndex++;
    }
    
    setCurrentDate({ month: MONTHS[monthIndex], year });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <CalendarIcon className="text-orange-500" size={36} />
             Calendar
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Indonesian calendar with Javanese pasaran and holidays.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-1">
          <button 
            onClick={handlePrevMonth}
            className="p-3 hover:bg-[var(--bg-secondary)] transition-colors text-[var(--text-primary)]"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="px-6 py-2 text-center min-w-[180px]">
            <span className="font-black uppercase tracking-widest text-sm text-[var(--text-primary)]">
              {currentDate.month} {currentDate.year}
            </span>
          </div>
          <button 
            onClick={handleNextMonth}
            className="p-3 hover:bg-[var(--bg-secondary)] transition-colors text-[var(--text-primary)]"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent animate-spin rounded-full" />
          <span className="font-black uppercase tracking-widest text-xs">Syncing Calendar</span>
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold">{error}</div>
      ) : calendar && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar Grid */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
              <div className="grid grid-cols-7 bg-[var(--bg-secondary)] border-b-2 border-[var(--border-color)]">
                {['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map((day, i) => (
                  <div key={day} className={`p-4 text-[10px] font-black uppercase tracking-widest text-center ${i === 0 ? 'text-red-500' : 'text-[var(--text-secondary)]'}`}>
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7">
                {calendar.days.map((day, idx) => (
                  <div 
                    key={idx} 
                    className={`min-h-[100px] p-2 border-r border-b border-[var(--border-color)] transition-colors relative
                      ${day.empty ? 'bg-[var(--bg-secondary)]/30' : 'hover:bg-[var(--bg-secondary)]'}
                      ${day.isToday ? 'bg-orange-500/10' : ''}
                    `}
                  >
                    {!day.empty && (
                      <>
                        <div className={`text-xl font-black tracking-tighter ${day.isHoliday || idx % 7 === 0 ? 'text-red-500' : 'text-[var(--text-primary)]'}`}>
                          {day.day}
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mt-1">
                          {day.pasaran}
                        </div>
                        {day.isToday && (
                          <div className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Events & Holidays */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] flex flex-col h-full">
              <div className="bg-[var(--bg-secondary)] p-4 border-b-2 border-[var(--border-color)] flex items-center gap-2">
                <CalendarDays size={18} className="text-orange-500" />
                <h3 className="font-black uppercase tracking-widest text-sm text-[var(--text-primary)]">Holidays & Events</h3>
              </div>
              <div className="p-4 space-y-4 overflow-y-auto max-h-[600px]">
                {calendar.events.length > 0 ? (
                  calendar.events.map((event, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-orange-500 transition-all group">
                      <div className={`w-10 h-10 flex-none flex items-center justify-center font-black text-sm border-2 ${event.isHoliday ? 'bg-red-500 text-white border-red-500' : 'border-[var(--border-color)] text-[var(--text-primary)]'}`}>
                        {event.day}
                      </div>
                      <div>
                        <h4 className={`font-bold text-sm leading-tight ${event.isHoliday ? 'text-red-500' : 'text-[var(--text-primary)]'}`}>
                          {event.name}
                        </h4>
                        <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest mt-1">
                          {event.dateText}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 opacity-50">
                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">No events found</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-6 flex gap-4">
              <Info className="text-orange-500 shrink-0" size={24} />
              <div className="text-sm">
                <h4 className="font-black uppercase tracking-widest text-xs mb-2">About Pasaran</h4>
                <p className="text-[var(--text-secondary)] leading-relaxed font-medium text-xs">
                  The Javanese calendar uses a 5-day cycle called Pasaran: Legi, Pahing, Pon, Wage, and Kliwon.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
