import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { SolutionsPage } from './components/SolutionsPage';
import { AboutPage } from './components/AboutPage';
import { CareersPage } from './components/CareersPage';
import { ContactPage } from './components/ContactPage';
import { ExploreSolutionsPage } from './components/ExploreSolutionsPage';
import { JoinUsPage } from './components/JoinUsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  const handlePageChange = (page: string) => {
    if (page === currentPage) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsLoading(false);
      window.scrollTo(0, 0);
    }, 300);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handlePageChange} />;
      case 'solutions':
        return <SolutionsPage />;
      case 'about':
        return <AboutPage />;
      case 'careers':
        return <CareersPage />;
      case 'contact':
        return <ContactPage />;
      case 'explore-solutions':
        return <ExploreSolutionsPage />;
      case 'join-us':
        return <JoinUsPage />;
      default:
        return <HomePage onNavigate={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-blue via-slate-900 to-dark-blue">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center glass-dark"
          >
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 border-4 border-neon-blue border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-white" style={{ fontFamily: 'var(--font-inter)' }}>
                Loading...
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating shapes for ambient effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="floating-shape w-32 h-32 top-1/4 left-10 opacity-10" style={{ animationDelay: '0s' }}></div>
        <div className="floating-shape w-24 h-24 top-3/4 right-20 opacity-15" style={{ animationDelay: '3s' }}></div>
        <div className="floating-shape w-40 h-40 bottom-1/4 left-1/3 opacity-10" style={{ animationDelay: '6s' }}></div>
      </div>
    </div>
  );
}