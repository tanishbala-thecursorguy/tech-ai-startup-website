import { useState } from 'react';
import { motion } from 'motion/react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Home', id: 'home' },
    { name: 'Solutions', id: 'solutions' },
    { name: 'About', id: 'about' },
    { name: 'Careers', id: 'careers' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-dark"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          className="cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => onPageChange('home')}
        >
          <h1 className="text-2xl font-bold neon-text" style={{ fontFamily: 'var(--font-poppins)' }}>
            NeoTech
          </h1>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <motion.button
              key={item.id}
              className={`px-4 py-2 rounded-lg transition-all duration-300 cursor-glow ${
                currentPage === item.id
                  ? 'text-neon-blue border-b-2 border-neon-blue'
                  : 'text-white hover:text-neon-blue'
              }`}
              whileHover={{ scale: 1.05 }}
              onClick={() => onPageChange(item.id)}
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              {item.name}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-dark border-t border-white/10"
        >
          <div className="px-6 py-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'text-neon-blue bg-white/10'
                    : 'text-white hover:text-neon-blue hover:bg-white/5'
                }`}
                onClick={() => {
                  onPageChange(item.id);
                  setIsMenuOpen(false);
                }}
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}