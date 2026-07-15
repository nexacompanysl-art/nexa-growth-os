import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import Objectives from './components/Objectives';
import FounderMode from './components/FounderMode';
import CRM from './components/CRM';
import RoutineGenerator from './components/RoutineGenerator';
import WeeklyReview from './components/WeeklyReview';

export default function App() {
  return (
    <BrowserRouter basename="/nexa-growth-os">
      <AppProvider>
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#09090B' }}>
          <Sidebar />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Header />
            <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/calendario" element={<Calendar />} />
                <Route path="/objetivos" element={<Objectives />} />
                <Route path="/fundador" element={<FounderMode />} />
                <Route path="/clientes" element={<CRM />} />
                <Route path="/rutina" element={<RoutineGenerator />} />
                <Route path="/revision" element={<WeeklyReview />} />
              </Routes>
            </main>
          </div>
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}
