import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface FooterProps {
  onOpenContact?: () => void;
  onOpenPrivacy?: () => void;
}

export default function Footer({ onOpenContact, onOpenPrivacy }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="w-full mt-auto border-t border-slate-200/50 bg-slate-50">
      <div className="py-16 px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="space-y-4">
          <span className="font-headline font-bold text-blue-950 text-lg">{t('nav.title')}</span>
          <p className="font-body text-sm leading-relaxed text-slate-500 max-w-xs">
            {t('footer.desc')}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900">{t('footer.social')}</span>
            <a 
              className="text-slate-500 hover:text-blue-700 transition-colors text-sm" 
              href="https://www.facebook.com/share/1JLgBjXbhr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a 
              className="text-slate-500 hover:text-blue-700 transition-colors text-sm" 
              href="https://www.linkedin.com/school/university-of-technology-sarawak-uts/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a 
              className="text-slate-500 hover:text-blue-700 transition-colors text-sm" 
              href="https://www.instagram.com/utsofficialswk?exln=YXBjYXp3NGlyMWN2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900">{t('footer.help')}</span>
            <button 
              type="button"
              onClick={onOpenContact}
              className="text-slate-500 hover:text-blue-700 transition-colors text-sm text-left"
            >
              {t('footer.support')}
            </button>
            <button 
              type="button"
              onClick={onOpenPrivacy}
              className="text-slate-500 hover:text-blue-700 transition-colors text-sm text-left"
            >
              {t('footer.privacy')}
            </button>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200/30 w-full md:w-auto md:border-none">
          <p className="font-body text-sm leading-relaxed text-slate-500">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
