import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Users, Newspaper, Video, Clock, MessageCircle, Mic, Server, Music, Book, Calendar, BookOpen, DollarSign, Languages, Type, Sparkles, Radio, Zap } from 'lucide-react';
import Jkt48Members from './pages/Jkt48Members';
import Jkt48News from './pages/Jkt48News';
import Jkt48Live from './pages/Jkt48Live';
import TikTok from './pages/TikTok';
import JadwalSholat from './pages/JadwalSholat';
import Threads from './pages/Threads';
import Noice from './pages/Noice';
import CheckHost from './pages/CheckHost';
import Ytmp3 from './pages/Ytmp3';
import Kbbi from './pages/Kbbi';
import Weton from './pages/Weton';
import Hadits from './pages/Hadits';
import Finance from './pages/Finance';
import AksaraJawa from './pages/AksaraJawa';
import Brat from './pages/Brat';
import Ai from './pages/Ai';
import Quran from './pages/Quran';
import Lirik from './pages/Lirik';
import Sepulsa from './pages/Sepulsa';

function NavItem({ to, icon: Icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
        }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </Link>
  );
}

function Layout({ children }) {
  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans antialiased overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-950 border-r border-gray-800 flex flex-col h-full">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Multi-Scraper
          </h1>
          <p className="text-xs text-gray-500 mt-1">Universal Tool v1.0</p>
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
          <NavItem to="/jadwal-sholat" icon={Clock} label="Jadwal Sholat" />
          <NavItem to="/kbbi" icon={Book} label="KBBI" />
          <NavItem to="/weton" icon={Calendar} label="Weton Jawa" />
          <NavItem to="/check-host" icon={Server} label="Check Host" />
          <NavItem to="/ytmp3" icon={Music} label="YTMP3" />
          <NavItem to="/lirik" icon={Music} label="Lirik Lagu" />
          <NavItem to="/hadits" icon={BookOpen} label="Hadits" />
          <NavItem to="/finance" icon={DollarSign} label="Finance" />
          <NavItem to="/sepulsa" icon={Zap} label="Sepulsa PLN" />
          <NavItem to="/aksara" icon={Languages} label="Aksara Jawa" />
          <NavItem to="/brat" icon={Type} label="Brat Generator" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-900 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Welcome Back</h2>
      <p className="text-gray-400">Select a tool from the sidebar to get started.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'AI Assistant', desc: 'Chat and Generate Images', path: '/ai', color: 'bg-indigo-600' },
          { title: 'JKT48 Members', desc: 'Get latest member list', path: '/jkt48/members', color: 'bg-red-500' },
          { title: 'TikTok', desc: 'Download videos without watermark', path: '/tiktok', color: 'bg-black' },
          { title: 'Aksara Jawa', desc: 'Latin to Javanese transliteration', path: '/aksara', color: 'bg-orange-600' },
          { title: 'Lirik Lagu', desc: 'Cari lirik lagu lengkap', path: '/lirik', color: 'bg-pink-600' },
        ].map((item) => (
          <Link key={item.path} to={item.path} className="block group">
            <div className={`p-6 rounded-xl border border-gray-800 bg-gray-950 hover:border-gray-700 transition-all hover:shadow-lg`}>
              <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center mb-4 text-white font-bold text-xl`}>
                {item.title[0]}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/jkt48/members" element={<Jkt48Members />} />
          <Route path="/jkt48/news" element={<Jkt48News />} />
          <Route path="/jkt48/live" element={<Jkt48Live />} />
          <Route path="/tiktok" element={<TikTok />} />
          <Route path="/jadwal-sholat" element={<JadwalSholat />} />
          <Route path="/threads" element={<Threads />} />
          <Route path="/noice" element={<Noice />} />
          <Route path="/check-host" element={<CheckHost />} />
          <Route path="/ytmp3" element={<Ytmp3 />} />
          <Route path="/lirik" element={<Lirik />} />
          <Route path="/kbbi" element={<Kbbi />} />
          <Route path="/weton" element={<Weton />} />
                              <Route path="/hadits" element={<Hadits />} />
                              <Route path="/finance" element={<Finance />} />
                              <Route path="/sepulsa" element={<Sepulsa />} />
                              <Route path="/aksara" element={<AksaraJawa />} />
          
          <Route path="/brat" element={<Brat />} />
          <Route path="/ai" element={<Ai />} />
          <Route path="/quran" element={<Quran />} />
        </Routes>
      </Layout>
    </Router>
  );
}
