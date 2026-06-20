import { Link } from 'react-router-dom';
import { Star, Play } from 'lucide-react';
import { Movie } from '../data/movies';

interface Props {
  movie: Movie;
  size?: 'small' | 'medium' | 'large';
}

export default function MovieCard({ movie, size = 'medium' }: Props) {
  const isSeries = movie.type === 'series';

  return (
    <Link to={`/movie/${movie.id}`} className={`movie-card movie-card-${size}`}>
      <div className="movie-card-poster" style={{ background: movie.gradient }}>
        <div className="movie-card-overlay">
          <div className="play-icon"><Play size={size === 'large' ? 36 : 28} fill="white" /></div>
        </div>
        {isSeries && <span className="series-badge">SERIES</span>}
        <div className="movie-card-rating">
          <Star size={12} fill="#fbbf24" stroke="#fbbf24" /> {movie.rating}
        </div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className="movie-card-meta">{movie.year} · {movie.language}{isSeries ? ` · S${movie.seasons}` : ` · ${movie.runtime}`}</p>
        <div className="movie-card-genres">
          {movie.genre.slice(0, 2).map(g => (
            <span key={g} className="genre-tag-small">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
