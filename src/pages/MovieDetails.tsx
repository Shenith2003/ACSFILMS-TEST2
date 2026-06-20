import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getById } from '../data/movies';
import MovieCard from '../components/MovieCard';
import VideoPlayer from '../components/VideoPlayer';
import { filterByGenre } from '../data/movies';
import { Star, Heart, Bookmark, Download, Clock, Globe, Film, Calendar, MapPin, MessageCircle, Send, ChevronLeft } from 'lucide-react';

interface Comment {
  id: number;
  user: string;
  text: string;
  date: string;
}

export default function MovieDetails() {
  const { id } = useParams();
  const { isLoggedIn, user, addToHistory, watchlist, toggleWatchlist } = useAuth();
  const movie = getById(parseInt(id || '0'));
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, user: 'MovieBuff42', text: 'Absolutely incredible film! The cinematography was breathtaking.', date: '2 days ago' },
    { id: 2, user: 'CinemaLover', text: 'One of the best I\'ve seen this year. Highly recommended!', date: '5 days ago' },
    { id: 3, user: 'FilmCritic101', text: 'Great performances all around. The director really outdid themselves.', date: '1 week ago' },
  ]);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);

  useEffect(() => {
    if (movie && isLoggedIn) addToHistory(movie.id);
  }, [movie?.id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!movie) {
    return (
      <div className="container not-found">
        <h2>Movie not found</h2>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  const isInWatchlist = watchlist.includes(movie.id);
  const related = filterByGenre(movie.genre[0]).filter(m => m.id !== movie.id).slice(0, 6);
  const isSeries = movie.type === 'series';

  const handleSubmitComment = () => {
    if (!newComment.trim()) return;
    setComments(prev => [{
      id: Date.now(),
      user: user?.name || 'Anonymous',
      text: newComment,
      date: 'Just now',
    }, ...prev]);
    setNewComment('');
  };

  return (
    <div className="movie-details-page">
      <div className="movie-details-hero" style={{ background: movie.gradient }}>
        <div className="movie-details-hero-overlay" />
        <div className="container movie-details-hero-content">
          <Link to="/" className="back-btn"><ChevronLeft size={20} /> Back</Link>
          <div className="movie-details-hero-info">
            <h1>{movie.title}</h1>
            <div className="movie-details-meta-row">
              <span><Calendar size={16} /> {movie.year}</span>
              <span><Clock size={16} /> {movie.runtime}</span>
              <span><Globe size={16} /> {movie.language}</span>
              <span><MapPin size={16} /> {movie.country}</span>
              {isSeries && <span><Film size={16} /> {movie.seasons} Season{movie.seasons! > 1 ? 's' : ''}, {movie.episodes} Episodes</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="container movie-details-body">
        <div className="movie-details-grid">
          <div className="movie-details-main">
            <VideoPlayer />

            <div className="movie-info-section">
              <div className="genre-tags">
                {movie.genre.map(g => <span key={g} className="genre-tag">{g}</span>)}
              </div>

              <p className="movie-description">{movie.description}</p>

              <div className="action-buttons">
                <button className={`action-btn ${isLiked ? 'liked' : ''}`} onClick={() => setIsLiked(!isLiked)}>
                  <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} /> {isLiked ? 'Liked' : 'Like'}
                </button>
                <button className={`action-btn ${isInWatchlist ? 'watchlisted' : ''}`} onClick={() => toggleWatchlist(movie.id)}>
                  <Bookmark size={18} fill={isInWatchlist ? 'currentColor' : 'none'} /> {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                </button>
                <button className="action-btn" onClick={() => setShowRequestModal(true)}>
                  <Download size={18} /> Request Movie
                </button>
              </div>
            </div>

            <div className="ratings-section">
              <h3>Ratings</h3>
              <div className="ratings-grid">
                <div className="rating-card imdb">
                  <span className="rating-label">IMDb</span>
                  <span className="rating-value">{movie.imdb}</span>
                  <div className="rating-bar"><div className="rating-fill" style={{ width: `${movie.imdb * 10}%` }} /></div>
                </div>
                <div className="rating-card tmdb">
                  <span className="rating-label">TMDb</span>
                  <span className="rating-value">{movie.tmdb}</span>
                  <div className="rating-bar"><div className="rating-fill" style={{ width: `${movie.tmdb * 10}%` }} /></div>
                </div>
                <div className="rating-card rt">
                  <span className="rating-label">Rotten Tomatoes</span>
                  <span className="rating-value">{movie.rottenTomatoes}%</span>
                  <div className="rating-bar"><div className="rating-fill" style={{ width: `${movie.rottenTomatoes}%` }} /></div>
                </div>
              </div>
            </div>

            <div className="rate-section">
              <h3>Rate this movie</h3>
              <div className="star-rating">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
                  <button
                    key={star}
                    className={`star-btn ${(hoverRating || userRating) >= star ? 'filled' : ''}`}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setUserRating(star)}
                  >
                    <Star size={24} fill={(hoverRating || userRating) >= star ? '#fbbf24' : 'none'} stroke="#fbbf24" />
                  </button>
                ))}
                {userRating > 0 && <span className="rating-text">{userRating}/10</span>}
              </div>
            </div>

            <div className="details-section">
              <h3>Details</h3>
              <div className="details-grid">
                <div className="detail-item"><strong>Director:</strong> {movie.director}</div>
                <div className="detail-item"><strong>Country:</strong> {movie.country}</div>
                <div className="detail-item"><strong>Language:</strong> {movie.language}</div>
                <div className="detail-item"><strong>Runtime:</strong> {movie.runtime}</div>
                <div className="detail-item"><strong>Year:</strong> {movie.year}</div>
                <div className="detail-item"><strong>Genre:</strong> {movie.genre.join(', ')}</div>
              </div>
            </div>

            <div className="cast-section">
              <h3>Cast</h3>
              <div className="cast-grid">
                {movie.cast.map((actor, i) => (
                  <div key={i} className="cast-card">
                    <div className="cast-avatar" style={{ background: `hsl(${i * 60 + 200}, 70%, 60%)` }}>
                      {actor.charAt(0)}
                    </div>
                    <span className="cast-name">{actor}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="download-section">
              <h3>Download & Subtitles</h3>
              <div className="download-options">
                <button className="download-btn">🎬 4K UHD</button>
                <button className="download-btn">🎥 1080p</button>
                <button className="download-btn">📹 720p</button>
                <button className="download-btn">💬 English Subs</button>
                <button className="download-btn">💬 Sinhala Subs</button>
              </div>
            </div>

            <div className="comments-section">
              <h3><MessageCircle size={20} /> Comments ({comments.length})</h3>
              {isLoggedIn ? (
                <div className="comment-form">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSubmitComment()}
                    className="comment-input"
                  />
                  <button className="comment-submit" onClick={handleSubmitComment}><Send size={18} /></button>
                </div>
              ) : (
                <p className="login-prompt"><Link to="/login">Sign in</Link> to leave a comment</p>
              )}
              <div className="comments-list">
                {comments.map(c => (
                  <div key={c.id} className="comment-item">
                    <div className="comment-avatar">{c.user.charAt(0)}</div>
                    <div className="comment-body">
                      <div className="comment-header">
                        <strong>{c.user}</strong>
                        <span>{c.date}</span>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="movie-details-sidebar">
            <div className="sidebar-card">
              <h3>You Might Also Like</h3>
              <div className="sidebar-movies">
                {related.map(m => <MovieCard key={m.id} movie={m} size="small" />)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showRequestModal && (
        <div className="modal-overlay" onClick={() => setShowRequestModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Request Movie</h2>
            <p>Your request for <strong>{movie.title}</strong> has been submitted! We'll notify you when it becomes available.</p>
            <button className="btn btn-primary" onClick={() => setShowRequestModal(false)}>Got it!</button>
          </div>
        </div>
      )}
    </div>
  );
}
