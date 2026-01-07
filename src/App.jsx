// React & Routing
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

// Page Components - JKT48
import Jkt48Members from './pages/Jkt48Members';
import Jkt48News from './pages/Jkt48News';
import Jkt48Live from './pages/Jkt48Live';

// Page Components - Social Media
import TikTok from './pages/TikTok';
import Threads from './pages/Threads';
import Noice from './pages/Noice';

// Page Components - Utilities
import Ai from './pages/Ai';
import Quran from './pages/Quran';
import Horror from './pages/Horror';
import JadwalSholat from './pages/JadwalSholat';
import Kbbi from './pages/Kbbi';
import Weton from './pages/Weton';
import CheckHost from './pages/CheckHost';
import Ytmp3 from './pages/Ytmp3';
import TraceMoe from './pages/TraceMoe';
import Lirik from './pages/Lirik';
import Hadits from './pages/Hadits';
import Finance from './pages/Finance';
import Sepulsa from './pages/Sepulsa';
import AksaraJawa from './pages/AksaraJawa';
import Brat from './pages/Brat';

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
          <Route path="/trace-moe" element={<TraceMoe />} />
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
          <Route path="/horror" element={<Horror />} /> 
        </Routes>
      </Layout>
    </Router>
  );
}
