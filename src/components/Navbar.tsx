import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../store/uiStore';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();
  const { activeProfile, setActiveProfile, setProfileMenuOpen, isProfileMenuOpen } = useUIStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  const profiles = [
    { id: '1', name: 'Davie', color: 'bg-netflix-red' },
    { id: '2', name: 'Kids', color: 'bg-blue-500' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-netflix-black shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center">
            <span className="text-netflix-red font-bold text-2xl md:text-3xl tracking-tighter">
              DAVIE<span className="text-white">STREAM</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-5 text-sm">
            <Link to="/" className="text-white/80 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/search" className="text-white/80 hover:text-white transition-colors">
              Search
            </Link>
            <Link to="/" className="text-white/80 hover:text-white transition-colors">
              My List
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <AnimatePresence>
            {showSearch ? (
              <motion.form
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                onSubmit={handleSearch}
                className="relative"
              >
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, genres..."
                  className="w-full bg-black/80 border border-white/30 text-white text-sm px-3 py-1.5 rounded outline-none focus:border-white/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowSearch(false)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  ✕
                </button>
              </motion.form>
            ) : (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setShowSearch(true)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>

          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!isProfileMenuOpen)}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded bg-netflix-red flex items-center justify-center text-sm font-bold">
                {activeProfile ? profiles.find((p) => p.id === activeProfile)?.name?.[0] ?? 'D' : 'D'}
              </div>
              <svg
                className={`w-3 h-3 text-white transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </button>

            <AnimatePresence>
              {isProfileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-48 glass rounded-lg overflow-hidden shadow-2xl"
                >
                  {profiles.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setActiveProfile(p.id);
                        setProfileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors ${
                        activeProfile === p.id ? 'bg-white/10' : ''
                      }`}
                    >
                      <div className={`w-7 h-7 rounded ${p.color} flex items-center justify-center text-xs font-bold`}>
                        {p.name[0]}
                      </div>
                      <span className="text-sm text-white">{p.name}</span>
                    </button>
                  ))}
                  <div className="border-t border-white/10">
                    <button
                      onClick={() => {
                        setActiveProfile(null);
                        setProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm text-white/60 hover:bg-white/10 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
}
