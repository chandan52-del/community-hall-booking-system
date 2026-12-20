import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PublicLayout } from './layouts/PublicLayout';
import { PageLoader } from './components/ui';

const WELCOME_SESSION_KEY = 'sabha_welcome_entered';

// Lazy-load page components for optimized bundle performance and code-splitting
const WelcomePage = lazy(() => import('./pages/WelcomePage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ExploreHallsPage = lazy(() => import('./pages/ExploreHallsPage'));
const HallDetailPage = lazy(() => import('./pages/HallDetailPage'));
const CalendarPage = lazy(() => import('./pages/CalendarPage'));
const CustomerPortalPage = lazy(() => import('./pages/CustomerPortalPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));

const HomeEntryGate: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  let hasEntered = false;
  try {
    hasEntered = sessionStorage.getItem(WELCOME_SESSION_KEY) === 'true';
  } catch {
    hasEntered = true;
  }

  if (!user && !location.hash && !hasEntered) {
    return <Navigate to="/welcome" replace />;
  }
  return <HomePage />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Dedicated 3D Welcome Experience */}
              <Route path="/welcome" element={<WelcomePage />} />

              {/* Public Application Layout & Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomeEntryGate />} />
                <Route path="/halls" element={<ExploreHallsPage />} />
                <Route path="/halls/:id" element={<HallDetailPage />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/customer" element={<CustomerPortalPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Route>

              {/* Catch-all fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
