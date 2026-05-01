export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string[];
  rating: number;
  year: number;
  duration: string;
  thumbnail: string;
  backdrop: string;
  videoUrl: string;
  trailerUrl: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface WatchProgress {
  movieId: string;
  currentTime: number;
  duration: number;
  timestamp: number;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  color: string;
}
