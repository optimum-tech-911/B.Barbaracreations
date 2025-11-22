import React, { useState } from 'react';
import { Page } from '../types';
import { Menu, X, ShoppingBag } from 'lucide-react';
import logo from '../src/logo.jpg';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Accueil', value: Page.HOME },
    { label: 'Boutique', value: Page.SHOP },
    { label: 'L\'Atelier', value: Page.ABOUT },
    { label: 'Événements', value: Page.MARKETS },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/95 backdrop-blur-sm border-b border-brand-rose">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer" 
            onClick={() => setPage(Page.HOME)}
          >
            <img
              src={logo}
              alt="B.Barbaracreations logo"
              className="h-12 w-12 rounded-full object-cover border border-brand-gold shadow-sm"
            />
            <div className="ml-3 leading-tight">
              <span className="block font-serif text-2xl md:text-3xl font-bold text-brand-dark tracking-tighter">
                B.Barbaracreations
              </span>
              <span className="block text-xs uppercase text-gray-600 tracking-[0.3em]">
                Bijoux artisanaux
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => setPage(item.value)}
                className={`${
                  currentPage === item.value 
                    ? 'text-brand-gold font-bold border-b-2 border-brand-gold' 
                    : 'text-brand-dark hover:text-brand-gold transition-colors'
                } px-3 py-2 text-sm uppercase tracking-widest font-sans`}
              >
                {item.label}
              </button>
            ))}
             <button
                onClick={() => setPage(Page.DASHBOARD)}
                className="text-gray-400 hover:text-brand-dark text-xs"
              >
                Admin
              </button>
            <button className="p-2 hover:bg-brand-rose rounded-full transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 bg-brand-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-brand-dark hover:bg-brand-rose focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setPage(item.value);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-brand-gold hover:bg-brand-cream"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
