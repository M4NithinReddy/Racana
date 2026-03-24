import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, X, Leaf } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  
  const isHome = currentPage === 'home';
  const bgColor = useTransform(
    scrollY,
    [0, 100],
    [isHome ? 'rgba(249, 247, 244, 0)' : 'rgba(249, 247, 244, 0.8)', 'rgba(249, 247, 244, 0.8)']
  );
  const borderColor = useTransform(
    scrollY,
    [0, 100],
    [isHome ? 'rgba(20, 20, 20, 0)' : 'rgba(20, 20, 20, 0.05)', 'rgba(20, 20, 20, 0.05)']
  );
  const textColor = useTransform(
    scrollY,
    [0, 100],
    [isHome ? 'rgba(249, 247, 244, 1)' : 'rgba(20, 20, 20, 1)', 'rgba(20, 20, 20, 1)']
  );

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Portfolio', value: 'portfolio' },
  ];

  return (
    <motion.nav 
      style={{ backgroundColor: bgColor, borderBottomColor: borderColor }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          style={{ color: textColor }}
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onPageChange('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-surface transition-transform group-hover:rotate-12">
            <Leaf size={20} />
          </div>
          <span className="font-serif text-xl tracking-tight font-bold">RACANA</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navItems.map((item) => (
            <motion.button
              key={item.value}
              onClick={() => onPageChange(item.value)}
              style={{ color: textColor }}
              className={`text-xs uppercase tracking-[0.2em] font-bold transition-opacity hover:opacity-100 ${
                currentPage === item.value ? 'opacity-100' : 'opacity-40'
              }`}
            >
              {item.label}
              {currentPage === item.value && (
                <motion.div 
                  layoutId="nav-underline"
                  className="h-0.5 bg-primary mt-1"
                />
              )}
            </motion.button>
          ))}
          <button className="bg-primary text-surface px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors">
            Inquire
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <motion.button 
          style={{ color: textColor }}
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface border-b border-ink/5 px-6 py-8 flex flex-col gap-6"
        >
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onPageChange(item.value);
                setIsOpen(false);
              }}
              className={`text-lg font-serif text-left ${
                currentPage === item.value ? 'text-primary' : 'text-ink/60'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button className="bg-primary text-surface px-6 py-4 rounded-xl text-sm font-bold uppercase tracking-wider">
            Inquire Now
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};
