
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomeDashboard from './pages/HomeDashboard';
import CountryDetailPage from './pages/CountryDetailPage';
import StudentProfilePage from './pages/StudentProfilePage';
import AllStudentsPage from './pages/AllStudentsPage';
import Fab from './components/Fab';

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-[#F8F9FA] border-8 border-[#FF9933]/20">
        <Header />
        <main className="p-4 md:p-8">
          <Routes>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/all-students" element={<AllStudentsPage />} />
            <Route path="/country/:countryName" element={<CountryDetailPage />} />
            <Route path="/student/:studentId" element={<StudentProfilePage />} />
          </Routes>
        </main>
        <Fab />
      </div>
    </HashRouter>
  );
}

export default App;
