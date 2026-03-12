// React & Routing
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

// Page Components - JKT48
const Jkt48Members = lazy(() => import('./pages/Jkt48Members'));
const Jkt48News = lazy(() => import('./pages/Jkt48News'));
const Jkt48Live = lazy(() => import('./pages/Jkt48Live'));
const Jkt48Theater = lazy(() => import('./pages/Jkt48Theater'));
const Jkt48Events = lazy(() => import('./pages/Jkt48Events'));

// Page Components - Social Media
const TikTok = lazy(() => import('./pages/TikTok'));
const Threads = lazy(() => import('./pages/Threads'));
const Noice = lazy(() => import('./pages/Noice'));
const Pinterest = lazy(() => import('./pages/Pinterest'));

// Page Components - Entertainment
const DensTv = lazy(() => import('./pages/DensTv'));
const DensTvDetail = lazy(() => import('./pages/DensTvDetail'));
const Horror = lazy(() => import('./pages/Horror'));
const Lirik = lazy(() => import('./pages/Lirik'));
const JadwalBola = lazy(() => import('./pages/JadwalBola'));
const NontonFilm = lazy(() => import('./pages/NontonFilm'));

// Page Components - Utilities
const Ai = lazy(() => import('./pages/Ai'));
const Quran = lazy(() => import('./pages/Quran'));
const JadwalSholat = lazy(() => import('./pages/JadwalSholat'));
const Khutbah = lazy(() => import('./pages/Khutbah'));
const Kbbi = lazy(() => import('./pages/Kbbi'));
const Weton = lazy(() => import('./pages/Weton'));
const CheckHost = lazy(() => import('./pages/CheckHost'));
const Ytmp3 = lazy(() => import('./pages/Ytmp3'));
const TraceMoe = lazy(() => import('./pages/TraceMoe'));
const Hadits = lazy(() => import('./pages/Hadits'));
const Finance = lazy(() => import('./pages/Finance'));
const FoodPrices = lazy(() => import('./pages/FoodPrices'));
const Sepulsa = lazy(() => import('./pages/Sepulsa'));
const AksaraJawa = lazy(() => import('./pages/AksaraJawa'));
const Brat = lazy(() => import('./pages/Brat'));
const PrimbonDate = lazy(() => import('./pages/PrimbonDate'));
const BmkgWeather = lazy(() => import('./pages/BmkgWeather'));
const ReverseGeocoding = lazy(() => import('./pages/ReverseGeocoding'));
const IndonesianCalendar = lazy(() => import('./pages/IndonesianCalendar'));
const BgRemover = lazy(() => import('./pages/BgRemover'));
const CekBpom = lazy(() => import('./pages/CekBpom'));
const Pddikti = lazy(() => import('./pages/Pddikti'));
const BmkgEarthquake = lazy(() => import('./pages/BmkgEarthquake'));

// Loading component
const Loading = () => (
  <div className="flex justify-center items-center h-full min-h-[50vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

export default function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bmkg-weather" element={<BmkgWeather />} />
            <Route path="/bmkg-earthquake" element={<BmkgEarthquake />} />
            <Route path="/reverse-geocoding" element={<ReverseGeocoding />} />
            <Route path="/bpom" element={<CekBpom />} />
            <Route path="/pddikti" element={<Pddikti />} />
            <Route path="/calendar" element={<IndonesianCalendar />} />
            <Route path="/jkt48/members" element={<Jkt48Members />} />
            <Route path="/jkt48/news" element={<Jkt48News />} />
            <Route path="/jkt48/live" element={<Jkt48Live />} />
            <Route path="/jkt48/theater" element={<Jkt48Theater />} />
            <Route path="/jkt48/events" element={<Jkt48Events />} />
            <Route path="/tiktok" element={<TikTok />} />
            <Route path="/denstv-live" element={<DensTv />} />
            <Route path="/denstv-live/watch/:id" element={<DensTvDetail />} />
            <Route path="/bg-remover" element={<BgRemover />} />
            <Route path="/jadwal-sholat" element={<JadwalSholat />} />
            <Route path="/threads" element={<Threads />} />
            <Route path="/noice" element={<Noice />} />
            <Route path="/pinterest" element={<Pinterest />} />
            <Route path="/check-host" element={<CheckHost />} />
            <Route path="/ytmp3" element={<Ytmp3 />} />
            <Route path="/trace-moe" element={<TraceMoe />} />
            <Route path="/lirik" element={<Lirik />} />
            <Route path="/jadwal-bola" element={<JadwalBola />} />
            <Route path="/nontonfilm" element={<NontonFilm />} />

            <Route path="/kbbi" element={<Kbbi />} />
            <Route path="/food-prices" element={<FoodPrices />} />
            <Route path="/weton" element={<Weton />} />
            <Route path="/hadits" element={<Hadits />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/sepulsa" element={<Sepulsa />} />
            <Route path="/aksara" element={<AksaraJawa />} />
            <Route path="/primbon-date" element={<PrimbonDate />} />

            <Route path="/brat" element={<Brat />} />
            <Route path="/ai" element={<Ai />} />
            <Route path="/quran" element={<Quran />} />
            <Route path="/horror" element={<Horror />} />
            <Route path="/khutbah" element={<Khutbah />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}
