import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';
import type { Movie } from '../utils/types';
import { getHeroMovies, getByCategory } from '../services/api';

export default function Home() {
  const [heroMovies, setHeroMovies] = useState<Movie[]>([]);
  const [trending, setTrending] = useState<Movie[]>([]);
  const [action, setAction] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [anime, setAnime] = useState<Movie[]>([]);
  const [drama, setDrama] = useState<Movie[]>([]);
  const [sciFi, setSciFi] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [hero, trendingData, actionData, topRatedData, animeData, dramaData, sciFiData] =
        await Promise.all([
          getHeroMovies(),
          getByCategory('trending'),
          getByCategory('action'),
          getByCategory('top-rated'),
          getByCategory('anime'),
          getByCategory('drama'),
          getByCategory('sci-fi'),
        ]);

      setHeroMovies(hero);
      setTrending(trendingData);
      setAction(actionData);
      setTopRated(topRatedData);
      setAnime(animeData);
      setDrama(dramaData);
      setSciFi(sciFiData);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Hero movies={heroMovies} loading={loading} />

      <div className="-mt-24 relative z-10">
        <MovieRow title="Trending Now" movies={trending} loading={loading} />
        <MovieRow title="Action & Adventure" movies={action} loading={loading} />
        <MovieRow title="Top Rated" movies={topRated} loading={loading} />
        <MovieRow title="Anime" movies={anime} loading={loading} />
        <MovieRow title="Drama" movies={drama} loading={loading} />
        <MovieRow title="Sci-Fi & Beyond" movies={sciFi} loading={loading} />
      </div>

      <Footer />
    </motion.div>
  );
}
