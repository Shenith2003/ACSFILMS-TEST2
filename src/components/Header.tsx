import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { genres, languages, years, searchMovies } from '../data/movies';
import { Menu, X, Search, Sun, Moon, ChevronDown, User, LogOut, Bookmark, Clock } from 'lucide-react';

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ReturnType<typeof searchMovies>>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowSearch(false);
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setShowAccountMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setShowSearch(false);
    setActiveDropdown(null);
  }, [location]);

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (q.length > 1) {
      setSearchResults(searchMovies(q).slice(0, 6));
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  };

  const goToSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  const dropdownItems: Record<string, { label: string; items: (string | number)[] }> = {
    Genre: { label: 'Genre', items: genres },
    Languages: { label: 'Languages', items: languages },
    Years: { label: 'Years', items: years },
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">▶</span>
          <span className="logo-text">ACS Films</span>
        </Link>

        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/?tab=movies" className="nav-link">All Movies</Link>
          <Link to="/?tab=series" className="nav-link">TV Series</Link>
          {Object.entries(dropdownItems).map(([key, { label, items }]) => (
            <div key={key} className="nav-dropdown" onClick={() => setActiveDropdown(activeDropdown === key ? null : key)}>
              <button className="nav-link dropdown-trigger">
                {label} <ChevronDown size={14} className={`dropdown-arrow ${activeDropdown === key ? 'rotated' : ''}`} />
              </button>
              {activeDropdown === key && (
                <div className="dropdown-menu">
                  {items.map(item => (
                    <Link
                      key={String(item)}
                      to={`/?${key.toLowerCase() === 'years' ? 'year' : key.toLowerCase()}=${encodeURIComponent(String(item))}`}
                      className="dropdown-item"
                      onClick={() => setActiveDropdown(null)}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link to="/?tab=collections" className="nav-link">Collections</Link>
        </nav>

        <div className="header-right">
          <div className="search-container" ref={searchRef}>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search movies, series..."
                value={searchQuery}
                onChange={e => handleSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && goToSearch()}
                className="search-input"
              />
              <button className="search-btn" onClick={goToSearch}><Search size={18} /></button>
            </div>
            {showSearch && searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map(m => (
                  <Link key={m.id} to={`/movie/${m.id}`} className="search-result-item" onClick={() => setShowSearch(false)}>
                    <div className="search-result-poster" style={{ background: m.gradient }} />
                    <div className="search-result-info">
                      <span className="search-result-title">{m.title}</span>
                      <span className="search-result-meta">{m.year} · {m.language} · {m.genre.join(', ')}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button className="theme-toggle" onClick={toggleTheme} title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {isLoggedIn ? (
            <div className="account-dropdown" ref={accountRef}>
              <button className="account-btn" onClick={() => setShowAccountMenu(!showAccountMenu)}>
                <div className="avatar">{user?.avatar}</div>
                <ChevronDown size={14} />
              </button>
              {showAccountMenu && (
                <div className="dropdown-menu account-menu">
                  <Link to="/account" className="dropdown-item" onClick={() => setShowAccountMenu(false)}>
                    <User size={16} /> My Account
                  </Link>
                  <Link to="/account?tab=watchlist" className="dropdown-item" onClick={() => setShowAccountMenu(false)}>
                    <Bookmark size={16} /> Watchlist
                  </Link>
                  <Link to="/account?tab=history" className="dropdown-item" onClick={() => setShowAccountMenu(false)}>
                    <Clock size={16} /> Watch History
                  </Link>
                  <button className="dropdown-item logout-btn" onClick={() => { logout(); setShowAccountMenu(false); }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="signin-btn">Sign In</Link>
          )}

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
