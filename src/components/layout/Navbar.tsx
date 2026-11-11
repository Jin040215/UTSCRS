import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { User } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: () => void;
  onOpenAbout?: () => void;
}

export default function Navbar({ onOpenContact, onOpenAbout }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const { currentUser } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm h-20">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-full">
        <div className="flex items-center gap-8">
          <a href="/">
            <img 
              src="https://directory.uts.edu.my/logouts.png" 
              alt="UTS Logo" 
              className="h-12 object-contain" 
            />
          </a>
          <div className="hidden md:flex gap-6 items-center">
            <a className="text-slate-600 font-medium hover:text-blue-800 transition-all duration-300" href="/">{t('nav.home')}</a>
            <button 
              type="button"
              onClick={onOpenAbout}
              className="text-slate-600 font-medium hover:text-blue-800 transition-all duration-300"
            >
              {t('nav.about')}
            </button>
            <button 
              type="button"
              onClick={onOpenContact}
              className="text-slate-600 font-medium hover:text-blue-800 transition-all duration-300"
            >
              {t('nav.contact')}
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-slate-100 rounded-full p-1 flex items-center gap-1">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-4 py-1.5 rounded-full text-xs transition-all duration-200 ${language === 'en' ? 'font-bold bg-[#001e40] text-white' : 'font-semibold text-slate-600 hover:bg-slate-200'}`}
            >
              ENG
            </button>
            <button 
              onClick={() => setLanguage('ms')}
              className={`px-4 py-1.5 rounded-full text-xs transition-all duration-200 ${language === 'ms' ? 'font-bold bg-[#001e40] text-white' : 'font-semibold text-slate-600 hover:bg-slate-200'}`}
            >
              BM
            </button>
            <button 
              onClick={() => setLanguage('zh')}
              className={`px-4 py-1.5 rounded-full text-xs transition-all duration-200 ${language === 'zh' ? 'font-bold bg-[#001e40] text-white' : 'font-semibold text-slate-600 hover:bg-slate-200'}`}
            >
              CN
            </button>
          </div>
          
          {currentUser && (
            <a 
              href="/profile" 
              className="h-10 w-10 rounded-full border-2 border-slate-200 overflow-hidden flex items-center justify-center hover:border-blue-500 transition-colors ml-2 bg-slate-100"
              title="Manage Profile"
            >
              {currentUser.photoURL ? (
                <img src={currentUser.photoURL} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <User className="h-6 w-6 text-slate-500" />
              )}
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
