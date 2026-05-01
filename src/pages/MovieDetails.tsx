import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Movie } from '../utils/types';
import { getMovieById, getRelatedMovies } from '../services/api';
import { useFavoritesStore } from '../store/favoritesStore';
import { SkeletonDetail } from '../components/Skeleton';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [related, setRelated] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavoritesStore();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([getMovieById(id), getRelatedMovies(id)]).then(([m, r]) => {
      setMovie(m);
      setRelated(r);
      setLoading(false);
    });
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <SkeletonDetail />;
  if (!movie) {
    return (
      <div className="min-h-screen bg-netflix-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Movie not found</h1>
          <button onClick={() => navigate('/')} className="btn-netflix-danger">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const fav = isFavorite(movie.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-netflix-black"
    >
      <div className="relative h-[60vh] md:h-[75vh]">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black/80 to-transparent" />

        <div className="absolute bottom-[10%] left-4 md:left-12 max-w-xl z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-3">{movie.title}</h1>

            <div className="flex items-center gap-3 text-sm text-white/80 mb-3">
              <span className="text-green-400 font-semibold">★ {movie.rating.toFixed(1)}</span>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
              <span className="px-1.5 py-0.5 border border-white/30 rounded text-xs">HD</span>
            </div>

            <p className="text-sm md:text-base text-white/70 mb-5 leading-relaxed">
              {movie.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {movie.genre.map((g) => (
                <span key={g} className="px-3 py-1 rounded-full border border-white/20 text-xs text-white/70">
                  {g}
                </span>
              ))}
            </div>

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
                onClick={() => toggleFavorite(movie)}
                className={`btn-netflix px-8 py-3 text-lg rounded transition-all ${
                  fav
                    ? 'bg-netflix-red/20 text-netflix-red border border-netflix-red'
                    : 'btn-netflix-secondary'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill={fav ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {fav ? 'Remove from List' : 'Add to My List'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="-mt-8 relative z-10">
        {related.length > 0 && <MovieRow title="More Like This" movies={related} />}
      </div>

      <Footer />
    </motion.div>
  );
}
