import React from 'react';
import { Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Terminal className="text-indigo-500 h-5 w-5" />
            <span className="text-lg font-bold text-white">TaskFlow AI</span>
            <span className="text-slate-500 text-sm ml-2">© 2026 All rights reserved.</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;