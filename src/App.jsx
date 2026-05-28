import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FAQPage from './pages/FAQPage';
import DocsPage from './pages/DocsPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import ViewPage from './pages/ViewPage';
import TermsModal from './components/TermsModal';

function App() {
  const [termsAccepted, setTermsAccepted] = useState(() => {
    return localStorage.getItem('gitgg_terms_accepted') === 'true';
  });

  const [showModal, setShowModal] = useState(!termsAccepted);

  const handleAcceptTerms = () => {
    localStorage.setItem('gitgg_terms_accepted', 'true');
    setTermsAccepted(true);
    setShowModal(false);
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <Link to="/" className="logo">GitGG</Link>
            <ul className="nav-links">
              <li><Link to="/">Главная</Link></li>
              <li><Link to="/docs">Документация</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/terms">Условия</Link></li>
              <li><Link to="/privacy">Политика</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/view/:shareId" element={<ViewPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div>
              <h4>GitGG</h4>
              <p style={{ color: '#94a3b8' }}>
                Покажи свой код миру. Поддержка всех Git платформ.
              </p>
            </div>
            <div>
              <h4>Навигация</h4>
              <ul>
                <li><Link to="/">Главная</Link></li>
                <li><Link to="/docs">Документация</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4>Правовая информация</h4>
              <ul>
                <li><Link to="/terms">Условия использования</Link></li>
                <li><Link to="/privacy">Политика конфиденциальности</Link></li>
              </ul>
            </div>
            <div>
              <h4>Платформы</h4>
              <div>
                <span className="platform-badge">GitHub</span>
                <span className="platform-badge">GitFlic</span>
                <span className="platform-badge">GitVerse</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px', color: '#94a3b8' }}>
            © 2024 GitGG. Все права защищены.
          </div>
        </div>
      </footer>

      {showModal && !termsAccepted && (
        <TermsModal onAccept={handleAcceptTerms} />
      )}
    </>
  );
}

export default App;
