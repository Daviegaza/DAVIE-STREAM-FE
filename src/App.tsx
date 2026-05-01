import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import MainLayout from './layouts/MainLayout';
import SplashScreen from './pages/SplashScreen';
import { useUIStore } from './store/uiStore';

const Home = lazy(() => import('./pages/Home'));
const MovieDetails = lazy(() => import('./pages/MovieDetails'));
const Watch = lazy(() => import('./pages/Watch'));
const Search = lazy(() => import('./pages/Search'));
const Login = lazy(() => import('./pages/Login'));
const ProfileSelector = lazy(() => import('./pages/ProfileSelector'));

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-netflix-black flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function AppRoutes() {
  const activeProfile = useUIStore((s) => s.activeProfile);
  const showSplash = useUIStore((s) => s.showSplash);

  if (showSplash) return <SplashScreen />;
  if (!activeProfile) return <Login />;

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/search" element={<Search />} />
        </Route>
        <Route path="/watch/:id" element={<Watch />} />
        <Route path="/profiles" element={<ProfileSelector />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
