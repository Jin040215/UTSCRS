import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import AdminGuard from './components/admin/AdminGuard.tsx';
import AdminLogin from './pages/admin/AdminLogin.tsx';
import AdminDashboard from './pages/admin/AdminDashboard.tsx';
import StudentGuard from './components/auth/StudentGuard.tsx';
import Profile from './pages/Profile';

// Auto-update mechanism to bypass aggressive mobile caching
fetch('/version.json', { cache: 'no-store' })
  .then(res => res.json())
  .then(data => {
    const localVersion = localStorage.getItem('app_build_version');
    if (localVersion && localVersion !== String(data.version)) {
      localStorage.setItem('app_build_version', String(data.version));
      window.location.reload();
    } else if (!localVersion) {
      localStorage.setItem('app_build_version', String(data.version));
    }
  })
  .catch(console.error);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/*" element={<App />} />
            <Route path="/profile" element={<StudentGuard><Profile /></StudentGuard>} />
            <Route path="/uts-admin-portal-99" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
            <Route path="/uts-admin-portal-99/login" element={<AdminLogin />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </AuthProvider>
  </StrictMode>,
);
