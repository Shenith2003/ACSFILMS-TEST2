import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getById } from '../data/movies';
import MovieCard from '../components/MovieCard';
import { User, LogOut, Clock, Bookmark, Settings, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Account() {
  const { user, isLoggedIn, logout, watchHistory, watchlist } = useAuth();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');

  if (!isLoggedIn) {
    return (
      <div className="container not-found">
        <h2>Please sign in to view your account</h2>
        <Link to="/login" className="btn btn-primary">Sign In</Link>
      </div>
    );
  }

  const historyMovies = watchHistory.map(id => getById(id)).filter((m): m is NonNullable<typeof m> => m !== undefined);
  const watchlistMovies = watchlist.map(id => getById(id)).filter((m): m is NonNullable<typeof m> => m !== undefined);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'history', label: 'Watch History', icon: <Clock size={18} /> },
    { id: 'watchlist', label: 'Watchlist', icon: <Bookmark size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="account-page">
      <div className="container">
        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-profile-card">
              <div className="account-avatar-large">{user?.avatar}</div>
              <h3>{user?.name}</h3>
              <p>{user?.email}</p>
            </div>
            <nav className="account-nav">
              {tabs.map(tab => (
                <Link
                  key={tab.id}
                  to={`/account?tab=${tab.id}`}
                  className={`account-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.icon} {tab.label}
                </Link>
              ))}
              <button className="account-nav-item logout" onClick={logout}>
                <LogOut size={18} /> Sign Out
              </button>
            </nav>
          </aside>

          <main className="account-content">
            {activeTab === 'profile' && (
              <div className="account-section">
                <h2>My Profile</h2>
                <div className="profile-info-card">
                  {isEditing ? (
                    <div className="profile-edit-form">
                      <label>Name</label>
                      <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="login-input" />
                      <label>Email</label>
                      <input type="email" value={user?.email} disabled className="login-input" />
                      <div className="edit-actions">
                        <button className="btn btn-primary" onClick={() => setIsEditing(false)}>Save</button>
                        <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="profile-details">
                      <div className="profile-row"><strong>Name</strong><span>{user?.name}</span></div>
                      <div className="profile-row"><strong>Email</strong><span>{user?.email}</span></div>
                      <div className="profile-row"><strong>Member Since</strong><span>2024</span></div>
                      <div className="profile-row"><strong>Movies Watched</strong><span>{watchHistory.length}</span></div>
                      <div className="profile-row"><strong>Watchlist</strong><span>{watchlist.length} titles</span></div>
                      <button className="btn btn-secondary" onClick={() => setIsEditing(true)}><Edit3 size={16} /> Edit Profile</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="account-section">
                <h2>Watch History</h2>
                {historyMovies.length > 0 ? (
                  <div className="movie-grid">
                    {historyMovies.map(m => <MovieCard key={m.id} movie={m} />)}
                  </div>
                ) : (
                  <div className="empty-state">
                    <Clock size={48} />
                    <p>No watch history yet</p>
                    <Link to="/" className="btn btn-primary">Start Watching</Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'watchlist' && (
              <div className="account-section">
                <h2>My Watchlist</h2>
                {watchlistMovies.length > 0 ? (
                  <div className="movie-grid">
                    {watchlistMovies.map(m => <MovieCard key={m.id} movie={m} />)}
                  </div>
                ) : (
                  <div className="empty-state">
                    <Bookmark size={48} />
                    <p>Your watchlist is empty</p>
                    <Link to="/" className="btn btn-primary">Browse Movies</Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="account-section">
                <h2>Settings</h2>
                <div className="settings-card">
                  <div className="setting-item">
                    <div>
                      <strong>Auto-play next episode</strong>
                      <p>Automatically play the next episode in a series</p>
                    </div>
                    <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="toggle-slider" /></label>
                  </div>
                  <div className="setting-item">
                    <div>
                      <strong>Show subtitles by default</strong>
                      <p>Enable subtitles for all content</p>
                    </div>
                    <label className="toggle-switch"><input type="checkbox" /><span className="toggle-slider" /></label>
                  </div>
                  <div className="setting-item">
                    <div>
                      <strong>Email notifications</strong>
                      <p>Receive email about new releases and updates</p>
                    </div>
                    <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="toggle-slider" /></label>
                  </div>
                  <div className="setting-item">
                    <div>
                      <strong>Content language preference</strong>
                      <p>Preferred language for browsing</p>
                    </div>
                    <select className="setting-select">
                      <option>English</option>
                      <option>Sinhala</option>
                      <option>Hindi</option>
                      <option>Korean</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
