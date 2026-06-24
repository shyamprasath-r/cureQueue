import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useQueue } from './hooks/useQueue';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ReceptionPage from './pages/ReceptionPage';
import DoctorPage from './pages/DoctorPage';
import PatientPage from './pages/PatientPage';
import DisplayBoardPage from './pages/DisplayBoardPage';

function AppShell() {
  const { connected } = useQueue();

  return (
    <Layout connected={connected}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reception" element={<ReceptionPage />} />
        <Route path="/doctor" element={<DoctorPage />} />
        <Route path="/patient" element={<PatientPage />} />
        <Route path="/display" element={<DisplayBoardPage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
