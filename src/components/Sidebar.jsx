import {
  Home, Users, Newspaper, Video, Clock, MessageCircle, Mic, Server, Music,
  Book, Calendar, BookOpen, DollarSign, Languages, Type, Sparkles, Radio, Zap, Skull
} from 'lucide-react';
import NavItem from './NavItem';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-950 border-r border-gray-800 flex flex-col h-full">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          KanataTools
        </h1>
        <p className="text-xs text-gray-500 mt-1">All-in-One Toolkit</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1 scrollbar-thin scrollbar-thumb-gray-800">
        <NavItem to="/" icon={Home} label="Dashboard" />
        
        <div className="pt-4 pb-2 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Social Media</div>
        <NavItem to="/tiktok" icon={Video} label="TikTok Downloader" />
        <NavItem to="/threads" icon={MessageCircle} label="Threads" />
        <NavItem to="/noice" icon={Mic} label="Noice Audio" />

        <div className="pt-4 pb-2 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">JKT48</div>
        <NavItem to="/jkt48/members" icon={Users} label="Members" />
        <NavItem to="/jkt48/news" icon={Newspaper} label="News" />
        <NavItem to="/jkt48/live" icon={Radio} label="Live Schedule" />

        <div className="pt-4 pb-2 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Utilities</div>
        <NavItem to="/ai" icon={Sparkles} label="AI Assistant" />
        <NavItem to="/quran" icon={Book} label="Al-Qur'an" />
        <NavItem to="/horror" icon={Skull} label="Cerita Horor" />
        <NavItem to="/jadwal-sholat" icon={Clock} label="Jadwal Sholat" />
        <NavItem to="/kbbi" icon={Book} label="KBBI" />
        <NavItem to="/weton" icon={Calendar} label="Weton Jawa" />
        <NavItem to="/check-host" icon={Server} label="Check Host" />
        <NavItem to="/ytmp3" icon={Music} label="YTMP3" />
        <NavItem to="/trace-moe" icon={Video} label="TraceMoe Anime" />
        <NavItem to="/lirik" icon={Music} label="Lirik Lagu" />
        <NavItem to="/hadits" icon={BookOpen} label="Hadits" />
        <NavItem to="/finance" icon={DollarSign} label="Finance" />
        <NavItem to="/sepulsa" icon={Zap} label="Sepulsa PLN" />
        <NavItem to="/aksara" icon={Languages} label="Aksara Jawa" />
        <NavItem to="/brat" icon={Type} label="Brat Generator" />
      </nav>
    </aside>
  );
}
