import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  watchHistory: number[];
  addToHistory: (id: number) => void;
  watchlist: number[];
  toggleWatchlist: (id: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('acs_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [watchHistory, setWatchHistory] = useState<number[]>(() => {
    const saved = localStorage.getItem('acs_history');
    return saved ? JSON.parse(saved) : [1, 7, 4, 10, 2];
  });
  const [watchlist, setWatchlist] = useState<number[]>(() => {
    const saved = localStorage.getItem('acs_watchlist');
    return saved ? JSON.parse(saved) : [3, 8, 16, 101];
  });

  const login = (email: string, _password: string) => {
    const newUser: User = {
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      avatar: email.charAt(0).toUpperCase(),
    };
    setUser(newUser);
    localStorage.setItem('acs_user', JSON.stringify(newUser));
    return true;
  };

  const signup = (name: string, email: string, _password: string) => {
    const newUser: User = {
      name,
      email,
      avatar: name.charAt(0).toUpperCase(),
    };
    setUser(newUser);
    localStorage.setItem('acs_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('acs_user');
  };

  const addToHistory = (id: number) => {
    setWatchHistory(prev => {
      const filtered = prev.filter(x => x !== id);
      const updated = [id, ...filtered].slice(0, 20);
      localStorage.setItem('acs_history', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleWatchlist = (id: number) => {
    setWatchlist(prev => {
      const updated = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem('acs_watchlist', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{
      user, isLoggedIn: !!user, login, signup, logout,
      watchHistory, addToHistory, watchlist, toggleWatchlist
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
