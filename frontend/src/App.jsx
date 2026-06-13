import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import ReportAnalyzer from './pages/ReportAnalyzer';
import PrescriptionAnalyzer from './pages/PrescriptionAnalyzer';
import AnatomyModule from './pages/AnatomyModule';
import AIAssistant from './pages/AIAssistant';
import History from './pages/History';
import Login from './pages/Login';
import Welcome from './pages/Welcome';

const isAuthenticated = () =>
  typeof window !== 'undefined' && localStorage.getItem('ashwini-auth') === 'true';

const RequireAuth = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { pathname } = useLocation();
  const isAuthPage = ['/login', '/welcome'].includes(pathname);

  return (
    <div className={`flex ${isAuthPage ? 'min-h-screen' : 'h-screen'} overflow-hidden bg-ashwini-bg`}>
      {!isAuthPage && (
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen((v) => !v)} />
      )}
      <div
        className="flex flex-col flex-1 overflow-hidden transition-all duration-300"
        style={{ marginLeft: !isAuthPage ? (sidebarOpen ? 'var(--sidebar-width)' : 'var(--sidebar-collapsed)') : 0 }}
      >
        {!isAuthPage && <Header onMenuToggle={() => setSidebarOpen((v) => !v)} />}
        <main className={`flex-1 overflow-y-auto ${isAuthPage ? '' : 'p-6'}`}>
          <div className={`max-w-7xl mx-auto ${isAuthPage ? '' : 'page-enter'}`}>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/welcome" element={<RequireAuth><Welcome /></RequireAuth>} />
              <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
              <Route path="/report" element={<RequireAuth><ReportAnalyzer /></RequireAuth>} />
              <Route path="/prescription" element={<RequireAuth><PrescriptionAnalyzer /></RequireAuth>} />
              <Route path="/anatomy" element={<RequireAuth><AnatomyModule /></RequireAuth>} />
              <Route path="/assistant" element={<RequireAuth><AIAssistant /></RequireAuth>} />
              <Route path="/history" element={<RequireAuth><History /></RequireAuth>} />
              <Route path="*" element={<Navigate to={isAuthenticated() ? '/welcome' : '/login'} replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
