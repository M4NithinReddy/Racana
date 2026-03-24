import React from 'react';
import { Leaf, Instagram, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-surface/90 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf size={24} className="text-secondary" />
              <span className="font-serif text-2xl tracking-tight font-bold text-surface">RACANA</span>
            </div>
            <p className="text-lg font-serif max-w-md text-surface/60 leading-relaxed">
              Crafting living architecture that honors the soul of nature and the spirit of modern living.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-secondary mb-6">Studio</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Our Process</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Portfolio</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-secondary mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li>hello@racana.studio</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Design District<br />New York, NY 10013</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-surface/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-6">
            <a href="#" className="hover:text-secondary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-secondary transition-colors"><Twitter size={20} /></a>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-surface/40">
            © 2026 RACANA ARCHITECTURE & DESIGN. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};
