import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Movie } from '../utils/types';
import { useFavoritesStore } from '../store/favoritesStore';
import { useWatchStore } from '../store/watchStore';

interface Props {
  movie: Movie;
  index?: number;
}

export default function MovieCard({ movie, index = 0 }: Props) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const progress = useWatchStore((s) => s.progress[movie.id]);
  const fav = isFavorite(movie.id);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => setHovered(true), 500);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHovered(false);
  };

  const progressPercent = progress
    ? Math.round((progress.currentTime / progress.duration) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="flex-shrink-0 relative cursor-pointer group"
      style={{ width: hovered ? '300px' : '200px', transition: 'width 0.3s ease' }}
    >
      <div
        onClick={() => navigate(`/movie/${movie.id}`)}
        className="relative rounded-md overflow-hidden"
      >
        {imgError ? (
          <div className="aspect-[2/3] bg-netflix-gray flex items-center justify-center text-white/40 text-sm p-2 text-center">
            {movie.title}
          </div>
        ) : (
          <img
            src={movie.thumbnail}
            alt={movie.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="aspect-[2/3] w-full object-cover rounded-md"
          />
        )}

        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent rounded-md"
          >
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="flex items-center gap-2 mb-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/watch/${movie.id}`);
                  }}
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-white/80 transition-colors"
                >
                  <svg className="w-4 h-4 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(movie);
                  }}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-colors ${
                    fav ? 'border-netflix-red text-netflix-red' : 'border-white/60 text-white hover:border-white'
                  }`}
                >
                  {fav ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  )}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/movie/${movie.id}`);
                  }}
                  className="w-9 h-9 rounded-full border-2 border-white/60 text-white flex items-center justify-center hover:border-white transition-colors ml-auto"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/80 mb-1">
                <span className="text-green-400 font-semibold">★ {movie.rating.toFixed(1)}</span>
                <span>{movie.year}</span>
                <span className="px-1.5 py-0.5 border border-white/30 rounded text-[10px]">HD</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {movie.genre.slice(0, 3).map((g) => (
                  <span key={g} className="text-[10px] text-white/60">
                    {g}{' · '}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {progress && progressPercent > 0 && progressPercent < 95 && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-netflix-gray">
          <div className="h-full bg-netflix-red" style={{ width: `${progressPercent}%` }} />
        </div>
      )}
    </motion.div>
  );
}
