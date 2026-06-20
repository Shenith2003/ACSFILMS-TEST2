import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import MovieCard from '../components/MovieCard';
import { movies, series, getTrendingMovies, getTrendingSeries, filterByGenre, filterByLanguage, filterByYear, filterByCollection, searchMovies, genres, languages, years, collections } from '../data/movies';
import { Filter, X } from 'lucide-react';

export default function Home() {
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [filterValue, setFilterValue] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const tab = searchParams.get('tab');
  const searchQuery = searchParams.get('search');
  const genreParam = searchParams.get('genre') || searchParams.get('Genre');
  const langParam = searchParams.get('language') || searchParams.get('Languages');
  const yearParam = searchParams.get('year') || searchParams.get('Years');
  const collectionParam = searchParams.get('collection') || searchParams.get('Collection');

  const displayMovies = useMemo(() => {
    if (searchQuery) return searchMovies(searchQuery);
    if (genreParam) return filterByGenre(genreParam);
    if (langParam) return filterByLanguage(langParam);
    if (yearParam) return filterByYear(parseInt(yearParam));
    if (collectionParam) return filterByCollection(collectionParam);
    if (activeFilter && filterValue) {
      if (activeFilter === 'genre') return filterByGenre(filterValue);
      if (activeFilter === 'language') return filterByLanguage(filterValue);
      if (activeFilter === 'year') return filterByYear(parseInt(filterValue));
    }
    return null;
  }, [searchQuery, genreParam, langParam, yearParam, collectionParam, activeFilter, filterValue]);

  const trendingMovies = getTrendingMovies();
  const trendingSeries = getTrendingSeries();

  const pageTitle = searchQuery
    ? `Search: "${searchQuery}"`
    : genreParam
    ? `${genreParam} Movies & Series`
    : langParam
    ? `${langParam} Movies & Series`
    : yearParam
    ? `Released in ${yearParam}`
    : collectionParam
    ? `${collectionParam} Collection`
    : null;

  const showHero = !tab && !searchQuery && !genreParam && !langParam && !yearParam && !collectionParam && !activeFilter;

  return (
    <div className="home-page">
      {showHero && <HeroSlider />}

      <div className="container">
        {pageTitle && (
          <div className="section-header">
            <h2 className="section-title">{pageTitle}</h2>
            <span className="section-count">{displayMovies?.length || 0} results</span>
          </div>
        )}

        {!tab && !pageTitle && !activeFilter && (
          <>
            <section className="content-section">
              <div className="section-header">
                <h2 className="section-title">🔥 Trending Movies</h2>
              </div>
              <div className="scroll-row">
                {trendingMovies.map(m => <MovieCard key={m.id} movie={m} size="small" />)}
              </div>
            </section>

            <section className="content-section">
              <div className="section-header">
                <h2 className="section-title">📺 Trending TV Series</h2>
              </div>
              <div className="scroll-row">
                {trendingSeries.map(m => <MovieCard key={m.id} movie={m} size="small" />)}
              </div>
            </section>
          </>
        )}

        {(displayMovies || tab || activeFilter) && (
          <section className="content-section">
            <div className="section-header">
              <h2 className="section-title">
                {tab === 'movies' ? '🎬 All Movies' : tab === 'series' ? '📺 All TV Series' : tab === 'collections' ? '🎞️ Collections' : pageTitle || '🎬 Browse'}
              </h2>
              <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
                <Filter size={16} /> Filters
              </button>
            </div>

            {showFilters && (
              <div className="filters-panel">
                <div className="filter-group">
                  <label>Genre</label>
                  <select value={activeFilter === 'genre' ? (filterValue || '') : ''} onChange={e => { if (e.target.value) { setActiveFilter('genre'); setFilterValue(e.target.value); } else { setActiveFilter(null); setFilterValue(null); } }}>
                    <option value="">All Genres</option>
                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Language</label>
                  <select value={activeFilter === 'language' ? (filterValue || '') : ''} onChange={e => { if (e.target.value) { setActiveFilter('language'); setFilterValue(e.target.value); } else { setActiveFilter(null); setFilterValue(null); } }}>
                    <option value="">All Languages</option>
                    {languages.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div className="filter-group">
                  <label>Year</label>
                  <select value={activeFilter === 'year' ? (filterValue || '') : ''} onChange={e => { if (e.target.value) { setActiveFilter('year'); setFilterValue(e.target.value); } else { setActiveFilter(null); setFilterValue(null); } }}>
                    <option value="">All Years</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                {(activeFilter || filterValue) && (
                  <button className="clear-filters-btn" onClick={() => { setActiveFilter(null); setFilterValue(null); }}>
                    <X size={14} /> Clear
                  </button>
                )}
              </div>
            )}

            {tab === 'collections' ? (
              <div className="collections-grid">
                {collections.map(c => {
                  const items = filterByCollection(c);
                  return (
                    <div key={c} className="collection-card" style={{ background: items[0]?.gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                      <div className="collection-overlay">
                        <h3>{c}</h3>
                        <p>{items.length} titles</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="movie-grid">
                {(displayMovies || (tab === 'series' ? series : movies)).map(m => (
                  <MovieCard key={m.id} movie={m} />
                ))}
              </div>
            )}
          </section>
        )}

        {!tab && !pageTitle && !activeFilter && (
          <>
            <section className="content-section">
              <div className="section-header">
                <h2 className="section-title">🎬 All Movies</h2>
              </div>
              <div className="movie-grid">
                {movies.map(m => <MovieCard key={m.id} movie={m} />)}
              </div>
            </section>

            <section className="content-section">
              <div className="section-header">
                <h2 className="section-title">📺 All TV Series</h2>
              </div>
              <div className="movie-grid">
                {series.map(m => <MovieCard key={m.id} movie={m} />)}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
