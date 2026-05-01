import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Movie } from '../utils/types';
import { getMovieById } from '../services/api';
import VideoPlayer from '../components/VideoPlayer';

export default function Watch() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getMovieById(id).then((m) => {
      setMovie(m);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Video not available</h1>
          <button onClick={() => navigate('/')} className="btn-netflix-danger">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return <VideoPlayer movie={movie} onBack={() => navigate(`/movie/${movie.id}`)} />;
}
