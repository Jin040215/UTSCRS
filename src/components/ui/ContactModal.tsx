import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Copy, Check, ExternalLink, ShieldCheck, Building2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPrivacy?: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, onOpenPrivacy }) => {
  const [copied, setCopied] = useState(false);
  const { language } = useLanguage();

  const phoneNumber = '084-367 300';
  const rawPhoneNumber = '084367300';

  const handleCopy = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/1JLgBjXbhr/',
      desc: 'University of Technology Sarawak',
      color: 'hover:border-blue-500 hover:text-blue-600',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/school/university-of-technology-sarawak-uts/',
      desc: 'Official University Page',
      color: 'hover:border-sky-600 hover:text-sky-700',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/utsofficialswk?exln=YXBjYXp3NGlyMWN2',
      desc: '@utsofficialswk',
      color: 'hover:border-pink-500 hover:text-pink-600',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative border border-slate-100"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#001e40] to-[#003366] text-white p-6 relative">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Building2 className="w-5 h-5 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-xl font-headline font-bold">
                    {language === 'zh' ? '联系我们' : language === 'ms' ? 'Hubungi Kami' : 'Contact Information'}
                  </h3>
                  <p className="text-xs text-blue-100/80">University of Technology Sarawak</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Department Info */}
              <div className="text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <p className="font-semibold text-[#001e40]">
                  UTS Marketing and Student Recruitment Department
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  1, Jalan Universiti, 96000 Sibu, Sarawak, Malaysia
                </p>
              </div>

              {/* Phone Section */}
              <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-900 block mb-1.5">
                  {language === 'zh' ? '联系电话' : language === 'ms' ? 'Nombor Telefon' : 'Telephone Contact'}
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xl font-headline font-bold text-[#001e40] tracking-wide block">
                        {phoneNumber}
                      </span>
                      <span className="text-xs text-slate-500">
                        {language === 'zh' ? '点击可直接拨打或复制' : language === 'ms' ? 'Klik untuk panggil atau salin' : 'Click to call or copy'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${rawPhoneNumber}`}
                      className="px-3.5 py-2 bg-[#001e40] text-white text-xs font-bold rounded-lg hover:bg-[#003366] transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {language === 'zh' ? '拨打' : language === 'ms' ? 'Panggil' : 'Call'}
                    </a>
                    <button
                      onClick={handleCopy}
                      className="px-3.5 py-2 bg-white text-slate-700 border border-slate-200 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          <span className="text-green-600 font-bold">
                            {language === 'zh' ? '已复制' : language === 'ms' ? 'Disalin' : 'Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          <span>{language === 'zh' ? '复制' : language === 'ms' ? 'Salin' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                  {language === 'zh' ? '官方社交平台' : language === 'ms' ? 'Saluran Media Sosial Rasmi' : 'Official Social Channels'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 bg-white rounded-xl border border-slate-200 flex items-center sm:flex-col sm:items-start justify-between sm:justify-start gap-2.5 transition-all text-slate-700 hover:shadow-sm ${s.color}`}
                    >
                      <div className="flex items-center gap-2 sm:gap-0 sm:flex-col sm:items-start">
                        <div className="p-1.5 rounded-lg bg-slate-50 text-slate-700">
                          {s.icon}
                        </div>
                        <div className="sm:mt-2">
                          <span className="font-bold text-sm block leading-tight">{s.name}</span>
                          <span className="text-[11px] text-slate-400 block truncate max-w-[140px]">{s.desc}</span>
                        </div>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Privacy Policy link button */}
              {onOpenPrivacy && (
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenPrivacy();
                    }}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline flex items-center gap-1.5 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    {language === 'zh' ? '查看隐私政策' : language === 'ms' ? 'Lihat Dasar Privasi' : 'Read Privacy Policy'}
                  </button>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    {language === 'zh' ? '关闭' : language === 'ms' ? 'Tutup' : 'Close'}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
