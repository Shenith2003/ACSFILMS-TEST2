import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-logo">
              <span className="logo-icon">▶</span> ACS Films
            </h3>
            <p className="footer-desc">Your premium destination for movies and TV series from around the world. Stream the latest blockbusters and hidden gems in stunning quality.</p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">f</a>
              <a href="#" className="social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-link" aria-label="Instagram">📷</a>
              <a href="#" className="social-link" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/?tab=movies">All Movies</Link>
            <Link to="/?tab=series">TV Series</Link>
            <Link to="/?tab=collections">Collections</Link>
            <Link to="/?Genre=Action">Action Movies</Link>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">FAQ</a>
            <a href="#">Request a Movie</a>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
            <a href="#">DMCA</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 ACS Films. All rights reserved.</p>
          <p>Made with ❤️ for movie lovers worldwide</p>
        </div>
      </div>
    </footer>
  );
}
