import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../data/movies';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent(i => (i + 1) % heroSlides.length), []);
  const prev = useCallback(() => setCurrent(i => (i - 1 + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="hero-slider">
      <div className="hero-slides-wrapper" style={{ transform: `translateX(-${current * 100}%)` }}>
        {heroSlides.map((s) => (
          <div key={s.id} className="hero-slide">
            <div className="hero-slide-bg" style={{ backgroundImage: `url(${s.image})` }} />
            <div className="hero-slide-gradient" />
            <div className="hero-content">
              <span className="hero-badge">FEATURED</span>
              <h1 className="hero-title">{s.title}</h1>
              <p className="hero-tagline">{s.tagline}</p>
              <div className="hero-actions">
                <Link to={`/movie/${s.movieId}`} className="btn btn-primary">
                  <Play size={20} fill="white" /> Watch Now
                </Link>
                <Link to={`/movie/${s.movieId}`} className="btn btn-secondary">More Info</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="hero-nav hero-prev" onClick={prev}><ChevronLeft size={28} /></button>
      <button className="hero-nav hero-next" onClick={next}><ChevronRight size={28} /></button>
      <div className="hero-dots">
        {heroSlides.map((_, i) => (
          <button key={i} className={`hero-dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </div>
  );
}
