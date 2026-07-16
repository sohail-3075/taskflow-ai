import React, { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/85 backdrop-blur-md border-b border-slate-900 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Terminal className="text-indigo-500 h-6 w-6" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              TaskFlow AI
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" onClick={(e) => handleScroll(e, 'features')} className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#pricing" onClick={(e) => handleScroll(e, 'pricing')} className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              Pricing
            </a>
            <a href="#footer" onClick={(e) => handleScroll(e, 'footer')} className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              About
            </a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => alert("Sign In Modal Open!")} className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              Sign In
            </button>
            <button 
              onClick={(e) => handleScroll(e, 'pricing')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Hamburger Menu */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-400 hover:text-white focus:outline-none">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-900 px-4 pt-2 pb-4 space-y-2">
          <a href="#features" onClick={(e) => handleScroll(e, 'features')} className="block text-slate-300 hover:text-white py-2 px-3 rounded-md hover:bg-slate-900">
            Features
          </a>
          <a href="#pricing" onClick={(e) => handleScroll(e, 'pricing')} className="block text-slate-300 hover:text-white py-2 px-3 rounded-md hover:bg-slate-900">
            Pricing
          </a>
          <a href="#footer" onClick={(e) => handleScroll(e, 'footer')} className="block text-slate-300 hover:text-white py-2 px-3 rounded-md hover:bg-slate-900">
            About
          </a>
          <div className="pt-4 border-t border-slate-900 space-y-2">
            <button onClick={() => alert("Sign In!")} className="w-full text-slate-300 hover:text-white py-2 px-3 rounded-md hover:bg-slate-900 text-left">
              Sign In
            </button>
            <button 
              onClick={(e) => handleScroll(e, 'pricing')}
              className="w-full bg-indigo-600 text-white py-2 px-3 rounded-md font-medium hover:bg-indigo-500 text-center block"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;