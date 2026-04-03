import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import PatientsPage from './pages/PatientsPage';
import PatientFilePage from './pages/PatientFilePage';
import AnalyticsPage from './pages/AnalyticsPage';
import PatientIntakePage from './pages/PatientIntakePage';
import { mockPatients } from './data/mockPatients';
import './App.css';

function App() {
  const [patients, setPatients] = useState(mockPatients);

  const addPatient = (patient) => {
    setPatients((prev) => [patient, ...prev]);
  };

  const updatePatient = (id, updates) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <TopBar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard patients={patients} />} />
              <Route path="/patients" element={<PatientsPage patients={patients} />} />
              <Route
                path="/patients/:id"
                element={<PatientFilePage patients={patients} updatePatient={updatePatient} />}
              />
              <Route path="/intake" element={<PatientIntakePage addPatient={addPatient} />} />
              <Route path="/analytics" element={<AnalyticsPage patients={patients} />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
