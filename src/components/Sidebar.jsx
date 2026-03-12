import {
  Home, Users, Newspaper, Video, Clock, MessageCircle, Mic, Server, Music,
  Book, Calendar, BookOpen, DollarSign, Languages, Type, Sparkles, Radio, Zap, Skull,
  Sun, Moon, Search, Quote, X, Maximize2, Ticket, CalendarDays, Radar, User, ShoppingCart,
  MapPin, Tv, Activity, ShieldCheck, GraduationCap, Trophy
} from 'lucide-react';
import NavItem from './NavItem';
import { useTheme } from '../contexts/ThemeContext';

export default function Sidebar({ onClose }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <aside className="w-full h-full bg-[var(--bg-primary)] border-r border-[var(--border-color)] flex flex-col transition-colors duration-200">
      <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--accent-color)] uppercase tracking-tight">
            KanataTools
          </h1>
          <p className="text-[10px] text-[var(--text-secondary)] font-bold uppercase tracking-widest mt-0.5">Toolkit v1.0</p>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={toggleTheme}
            className="p-2 hover:bg-[var(--bg-secondary)] rounded-md transition-colors border border-transparent hover:border-[var(--border-color)]"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button 
            onClick={onClose}
            className="p-2 md:hidden hover:bg-[var(--bg-secondary)] rounded-md transition-colors border border-transparent hover:border-[var(--border-color)] text-[var(--text-primary)]"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5 custom-scrollbar">
        <NavItem to="/" icon={Home} label="Dashboard" onClick={onClose} />
        
        {/* Islamic Tools */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Islamic</div>
        <NavItem to="/quran" icon={Book} label="Al-Qur'an" onClick={onClose} />
        <NavItem to="/hadits" icon={BookOpen} label="Hadits" onClick={onClose} />
        <NavItem to="/khutbah" icon={BookOpen} label="Khutbah" onClick={onClose} />
        <NavItem to="/jadwal-sholat" icon={Clock} label="Prayers" onClick={onClose} />

        {/* JKT48 Section */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">JKT48</div>
        <NavItem to="/jkt48/live" icon={Radio} label="Live Monitor" onClick={onClose} />
        <NavItem to="/jkt48/theater" icon={Ticket} label="Theater" onClick={onClose} />
        <NavItem to="/jkt48/events" icon={CalendarDays} label="Events" onClick={onClose} />
        <NavItem to="/jkt48/news" icon={Newspaper} label="News" onClick={onClose} />
        <NavItem to="/jkt48/members" icon={Users} label="Members" onClick={onClose} />

        {/* Media & Downloads */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Media</div>
        <NavItem to="/denstv-live" icon={Tv} label="Dens.TV" onClick={onClose} />
        <NavItem to="/tiktok" icon={Video} label="TikTok" onClick={onClose} />
        <NavItem to="/pinterest" icon={Video} label="Pinterest Video" onClick={onClose} />
        <NavItem to="/ytmp3" icon={Music} label="YouTube" onClick={onClose} />
        <NavItem to="/threads" icon={MessageCircle} label="Threads" onClick={onClose} />
        <NavItem to="/noice" icon={Mic} label="Noice" onClick={onClose} />
        <NavItem to="/trace-moe" icon={Search} label="Trace Anime" onClick={onClose} />
        <NavItem to="/lirik" icon={Quote} label="Lyrics" onClick={onClose} />
        <NavItem to="/jadwal-bola" icon={Trophy} label="Football" onClick={onClose} />
        <NavItem to="/nontonfilm" icon={Video} label="Nonton Film" onClick={onClose} />

        {/* Primbon Section */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Primbon</div>
        <NavItem to="/weton" icon={Calendar} label="Weton Jawa" onClick={onClose} />
        <NavItem to="/primbon-date" icon={Calendar} label="Konversi Tanggal" onClick={onClose} />
        <NavItem to="/horror" icon={Skull} label="Horror Story" onClick={onClose} />

        {/* AI & Creative */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Intelligence</div>
        <NavItem to="/ai" icon={Sparkles} label="AI Assistant" onClick={onClose} />
        <NavItem to="/bg-remover" icon={Maximize2} label="BG Remover" onClick={onClose} />
        <NavItem to="/brat" icon={Type} label="Brat Generator" onClick={onClose} />

        {/* Economy & Finance */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Economy</div>
        <NavItem to="/finance" icon={DollarSign} label="Market & Kurs" onClick={onClose} />
        <NavItem to="/food-prices" icon={ShoppingCart} label="Food Prices" onClick={onClose} />
        <NavItem to="/sepulsa" icon={Zap} label="PLN Check" onClick={onClose} />

        {/* Knowledge & Info */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Reference</div>
        <NavItem to="/calendar" icon={Calendar} label="Calendar" onClick={onClose} />
        <NavItem to="/bmkg-weather" icon={Sun} label="BMKG Weather" onClick={onClose} />
        <NavItem to="/bmkg-earthquake" icon={Activity} label="BMKG Gempa" onClick={onClose} />
        <NavItem to="/bpom" icon={ShieldCheck} label="Cek BPOM" onClick={onClose} />
        <NavItem to="/pddikti" icon={GraduationCap} label="PDDikti" onClick={onClose} />
        <NavItem to="/kbbi" icon={Book} label="KBBI" onClick={onClose} />
        <NavItem to="/aksara" icon={Languages} label="Aksara Jawa" onClick={onClose} />

        {/* Development */}
        <div className="pt-6 pb-2 px-4 text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em]">Technical</div>
        <NavItem to="/reverse-geocoding" icon={MapPin} label="Reverse Geocoding" onClick={onClose} />
        <NavItem to="/check-host" icon={Server} label="Host Checker" onClick={onClose} />
        {/* <NavItem to="/recon" icon={Radar} label="Recon Tools" onClick={onClose} /> */}
      </nav>
    </aside>
  );
}
