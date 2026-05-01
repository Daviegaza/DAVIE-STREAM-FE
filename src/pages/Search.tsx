import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Movie } from '../utils/types';
import { searchMovies } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';
import { SkeletonRow } from '../components/Skeleton';
import Footer from '../components/Footer';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    searchMovies(debouncedQuery).then((data) => {
      setResults(data);
      setLoading(false);
    });
  }, [debouncedQuery]);

  useEffect(() => {
    if (query.trim()) {
      setSearchParams({ q: query });
    }
  }, [query, setSearchParams]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-netflix-black pt-24 pb-12"
    >
      <div className="px-4 md:px-12">
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, genres, keywords..."
              className="w-full bg-netflix-dark border border-white/20 text-white text-lg px-12 py-4 rounded-lg outline-none focus:border-white/50 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {loading && <SkeletonRow />}

        {!loading && searched && results.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-white/60 mb-2">No results found</h2>
            <p className="text-white/40">Try a different search term</p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <>
            <p className="text-white/50 text-sm mb-4">
              {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{debouncedQuery}&rdquo;
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {results.map((movie, i) => (
                <div key={movie.id} className="w-full">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="w-full"
                    style={{ width: '100%' }}
                  >
                    <MovieCard movie={movie} index={i} />
                  </motion.div>
                </div>
              ))}
            </div>
          </>
        )}

        {!searched && !loading && (
          <div className="text-center py-20">
            <h2 className="text-xl text-white/40">Type to search for movies and shows</h2>
          </div>
        )}
      </div>

      <Footer />
    </motion.div>
  );
}
