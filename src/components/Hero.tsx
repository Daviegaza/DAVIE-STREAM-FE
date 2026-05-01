import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Movie } from '../utils/types';
import { useFavoritesStore } from '../store/favoritesStore';

interface Props {
  movies: Movie[];
  loading?: boolean;
}

export default function Hero({ movies, loading }: Props) {
  const [current, setCurrent] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavoritesStore();

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % movies.length);
    setImgLoaded(false);
  }, [movies.length]);

  useEffect(() => {
    if (movies.length <= 1) return;
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next, movies.length]);

  if (loading || !movies.length) {
    return (
      <div className="relative h-[85vh] w-full">
        <div className="absolute inset-0 skeleton rounded-none" />
        <div className="absolute bottom-[15%] left-4 md:left-12 space-y-4 max-w-2xl">
          <div className="skeleton h-12 w-80" />
          <div className="skeleton h-5 w-[500px]" />
          <div className="skeleton h-5 w-[400px]" />
          <div className="flex gap-3 mt-6">
            <div className="skeleton h-12 w-36 rounded-md" />
            <div className="skeleton h-12 w-44 rounded-md" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-netflix-black to-transparent" />
      </div>
    );
  }

  const movie = movies[current];
  const fav = isFavorite(movie.id);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: imgLoaded ? 1 : 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={movie.backdrop}
            alt={movie.title}
            onLoad={() => setImgLoaded(true)}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" />

      <div className="absolute bottom-1/4 left-4 md:left-12 max-w-xl z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-3 drop-shadow-lg">{movie.title}</h1>
            <p className="text-sm md:text-base text-white/80 line-clamp-3 mb-4 drop-shadow-md max-w-lg">
              {movie.description}
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => navigate(`/watch/${movie.id}`)}
                className="btn-netflix-primary px-8 py-3 text-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Play
              </button>
              <button
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="btn-netflix-secondary px-8 py-3 text-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
                More Info
              </button>
              <button
                onClick={() => toggleFavorite(movie)}
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                  fav
                    ? 'border-netflix-red text-netflix-red bg-netflix-red/20'
                    : 'border-white/50 text-white hover:border-white'
                }`}
              >
                <svg className="w-5 h-5" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 right-8 z-10 flex gap-2">
        {movies.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrent(i);
              setImgLoaded(false);
            }}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-netflix-red' : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
