import { useState, useEffect } from 'react';
import { useCallback } from 'react';

// Components
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import SeasonEnvironment from './components/SeasonEnvironment';
import AuthModal from './components/AuthModal';

// Pages
import Home from './pages/Home';
import Studio from './pages/Studio';
import Projects from './pages/Projects';
import Community from './pages/Community';
import Contact from './pages/Contact';

import './App.css';

// Simple client-side router
const PAGES = {
  home: Home,
  studio: Studio,
  projects: Projects,
  community: Community,
  contact: Contact,
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigate = useCallback((page) => {
    if (page === currentPage) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setIsTransitioning(false);
    }, 180);
  }, [currentPage]);

  const PageComponent = PAGES[currentPage] || Home;

  return (
    <div className="app" style={{ opacity: isTransitioning ? 0 : 1, transition: 'opacity 180ms ease' }}>
      <SeasonEnvironment />
      <AuthModal />
      <Navigation currentPage={currentPage} navigate={navigate} />
      <main>
        <PageComponent navigate={navigate} />
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

export default App;
