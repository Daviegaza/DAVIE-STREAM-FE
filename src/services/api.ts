import type { Movie } from '../utils/types';
import moviesData from '../data/movies.json';

const movies: Movie[] = moviesData as Movie[];

function delay(ms: number = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms + Math.random() * 400));
}

export async function getMovies(): Promise<Movie[]> {
  await delay();
  return movies;
}

export async function getMovieById(id: string): Promise<Movie | null> {
  await delay(200);
  return movies.find((m) => m.id === id) ?? null;
}

export async function searchMovies(query: string): Promise<Movie[]> {
  await delay(200);
  const q = query.toLowerCase();
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q)) ||
      m.description.toLowerCase().includes(q)
  );
}

export async function getByCategory(category: string): Promise<Movie[]> {
  await delay(250);
  if (category === 'drama') {
    return movies.filter((m) => m.genre.includes('Drama'));
  }
  if (category === 'sci-fi') {
    return movies.filter((m) => m.genre.includes('Sci-Fi'));
  }
  return movies.filter((m) => m.category === category);
}

export async function getRelatedMovies(movieId: string): Promise<Movie[]> {
  await delay(200);
  const movie = movies.find((m) => m.id === movieId);
  if (!movie) return [];
  return movies
    .filter((m) => m.id !== movieId && m.genre.some((g) => movie.genre.includes(g)))
    .slice(0, 8);
}

export async function getHeroMovies(): Promise<Movie[]> {
  await delay(150);
  return movies.filter((m) => m.category === 'trending').slice(0, 5);
}
