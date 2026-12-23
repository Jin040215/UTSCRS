import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Brain, GraduationCap, X, User, Phone, ShieldCheck, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ensureUserProfile, signInWithGoogle, signInWithGoogleRedirect } from '../services/auth';
import { auth } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import { BigFiveModel } from '../components/ui/BigFiveModel';

const PENDING_START_KEY = 'utscrs_pending_start_assessment';

const setPendingStart = () => {
  try {
    sessionStorage.setItem(PENDING_START_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsers
  }
};

const hasPendingStart = () => {
  try {
    return sessionStorage.getItem(PENDING_START_KEY) === '1';
  } catch {
    return false;
  }
};

const clearPendingStart = () => {
  try {
    sessionStorage.removeItem(PENDING_START_KEY);
  } catch {
    // Ignore storage errors in restricted browsers
  }
};

const BACKGROUND_IMAGES = [
  {
    url: '/uts-campus-1.jpg',
    fallback: 'https://set.uts.edu.my/wp-content/uploads/2020/08/2A.jpg',
    alt: 'UTS Campus Building Exterior',
  },
  {
    url: '/uts-campus-2.jpg',
    fallback: '/uts-campus-2.jpg',
    alt: 'UTS Campus Futuristic Interior Atrium',
  }
];

interface HomeProps {
  onStart: () => void;
  onOpenContact?: () => void;
  onOpenPrivacy?: () => void;
}

export default function Home({ onStart, onOpenContact, onOpenPrivacy }: HomeProps) {
  const { t, language } = useLanguage();
  const { currentUser } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [showDirectPhone, setShowDirectPhone] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const hasStartedRef = useRef(false);
  const onStartRef = useRef(onStart);
  onStartRef.current = onStart;

  const proceedToAssessment = useCallback(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    clearPendingStart();
    setShowAuthModal(false);
    setIsAuthenticating(false);
    setAuthError(null);
    onStartRef.current();
  }, []);

  // Automatically continue to the questionnaire if the user authenticates while the modal is open
  // or returns from a Google redirect sign-in.
  useEffect(() => {
    if (currentUser && (showAuthModal || hasPendingStart())) {
      void ensureUserProfile(currentUser);
      proceedToAssessment();
    }
  }, [currentUser, showAuthModal, proceedToAssessment]);

  // Auto-swipe every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [bgIndex]);

  // Touch handlers for manual swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;
    if (diffX > 40) {
      // Swiped left -> next image
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    } else if (diffX < -40) {
      // Swiped right -> previous image
      setBgIndex((prev) => (prev - 1 + BACKGROUND_IMAGES.length) % BACKGROUND_IMAGES.length);
    }
    setTouchStartX(null);
  };

  const handleGoogleSignIn = async () => {
    const existingUser = currentUser || auth.currentUser;
    if (existingUser) {
      void ensureUserProfile(existingUser);
      proceedToAssessment();
      return;
    }

    setIsAuthenticating(true);
    setAuthError(null);
    setPendingStart();

    try {
      const user = await signInWithGoogle();
      if (user) {
        proceedToAssessment();
      }
    } catch (error: any) {
      // On mobile browsers, popup messaging may fail even after auth succeeded
      if (auth.currentUser) {
        void ensureUserProfile(auth.currentUser);
        proceedToAssessment();
        return;
      }

      if (error?.code === 'auth/popup-blocked') {
        try {
          await signInWithGoogleRedirect();
          return;
        } catch (redirectError) {
          console.error('Google redirect sign-in failed', redirectError);
        }
      }

      clearPendingStart();

      if (
        error?.code === 'auth/popup-closed-by-user' ||
        error?.code === 'auth/cancelled-popup-request'
      ) {
        setAuthError(
          language === 'zh'
            ? '登录窗口已关闭，请重试或选择以访客身份继续。'
            : language === 'ms'
            ? 'Tetingkap log masuk ditutup. Sila cuba lagi atau teruskan sebagai tetamu.'
            : 'Sign-in window was closed before completing. Please try again or continue as guest.'
        );
      } else {
        setAuthError(
          language === 'zh'
            ? 'Google 登录未能完成，请重试或选择以访客身份继续。'
            : language === 'ms'
            ? 'Log masuk Google gagal diselesaikan. Sila cuba lagi atau teruskan sebagai tetamu.'
            : 'Google sign-in could not be completed. Please try again or continue as guest.'
        );
      }
      console.error('Google Sign-in failed', error);
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section with Swipable Background Image */}
      <section 
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative min-h-[70vh] md:min-h-[90vh] flex items-center justify-center px-4 md:px-6 py-16 md:py-24 overflow-hidden select-none"
      >
        {/* Animated Background Image Carousel */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <AnimatePresence initial={false} mode="wait">
            <motion.img
              key={bgIndex}
              src={BACKGROUND_IMAGES[bgIndex].url}
              onError={(e) => {
                if (BACKGROUND_IMAGES[bgIndex].fallback) {
                  e.currentTarget.src = BACKGROUND_IMAGES[bgIndex].fallback;
                }
              }}
              alt={BACKGROUND_IMAGES[bgIndex].alt}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.22, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="w-full h-full object-cover blur-[2px]"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-8 bg-blue-50 px-4 py-1.5 rounded-full"
          >
            <GraduationCap className="text-[#001e40] w-4 h-4" />
            <span className="text-[#001e40] text-[10px] font-bold tracking-widest uppercase">
              {t('home.badge')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-[#001e40] mb-6 md:mb-8 leading-tight font-headline"
          >
            {t('home.title1')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#001e40] to-[#003366]">
              {t('home.title2')}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-12 font-body leading-relaxed"
          >
            {t('home.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-4"
          >
            <button
              onClick={() => {
                if (currentUser || auth.currentUser) {
                  proceedToAssessment();
                } else {
                  setAuthError(null);
                  setShowAuthModal(true);
                }
              }}
              className="group relative px-6 py-3.5 md:px-10 md:py-5 bg-gradient-to-br from-[#001e40] to-[#003366] text-white rounded-xl font-bold tracking-tight text-base md:text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                {t('home.startBtn')}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            {/* Background Image Swipe Bullets */}
            <div className="flex items-center gap-2 pt-1" title="Swipe or click to change background">
              {BACKGROUND_IMAGES.map((_, idx) => {
                const isActive = bgIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setBgIndex(idx)}
                    className={`transition-all duration-300 rounded-full ${
                      isActive 
                        ? 'w-7 h-2 bg-[#001e40] shadow-sm' 
                        : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Switch to UTS campus view ${idx + 1}`}
                    title={`View campus image ${idx + 1}`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Big Five Explanation */}
      <section id="about" className="max-w-7xl mx-auto w-full px-4 md:px-8 pb-16 md:pb-24">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 mb-3 bg-blue-50 px-3.5 py-1 rounded-full text-[#001e40] text-xs font-bold uppercase tracking-wider">
            <Brain className="w-3.5 h-3.5 text-blue-600" />
            <span>Big Five (OCEAN) Framework</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-[#001e40] mb-4">
            {t('home.bigFiveTitle')}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            {t('home.bigFiveDesc')}
          </p>
        </div>

        {/* Interactive Big Five Personality Traits Model */}
        <BigFiveModel />
      </section>

      {/* Contact & Support Section */}
      <section id="contact" className="max-w-7xl mx-auto w-full px-4 md:px-8 pb-16 md:pb-24">
        <div className="bg-gradient-to-br from-[#001e40] to-[#003366] rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 bg-white/10 px-3.5 py-1 rounded-full text-blue-200 text-xs font-semibold backdrop-blur-sm">
              <Phone className="w-3.5 h-3.5" />
              <span>UTS Marketing & Student Recruitment</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-white mb-3">
              {language === 'zh' ? '需要个性化升学指导？联系我们' : language === 'ms' ? 'Perlukan Bimbingan Peribadi? Hubungi Kami' : 'Need Personalised Guidance? Contact Us'}
            </h2>
            <p className="text-blue-100/80 text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
              {language === 'zh'
                ? '对专业要求、课程匹配或大学录取流程有任何疑问？我们的学术招生与辅导团队随时为您提供协助。'
                : language === 'ms'
                ? 'Ada sebarang soalan tentang syarat kemasukan, padanan kursus atau proses pengambilan? Pasukan pengambilan akademik kami sedia membantu anda.'
                : 'Have questions about degree requirements, course matching, or the intake process? Our academic recruitment team is available to assist you.'}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {/* Contact Button showing phone number */}
              <button
                type="button"
                onClick={() => {
                  if (onOpenContact) {
                    onOpenContact();
                  } else {
                    setShowDirectPhone(!showDirectPhone);
                  }
                }}
                className="px-5 py-3 bg-white text-[#001e40] rounded-xl font-bold text-sm hover:bg-blue-50 transition-all flex items-center gap-2 shadow-md active:scale-95"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Contact: 084-367 300</span>
              </button>

              {/* Direct Phone Display if toggled */}
              {showDirectPhone && (
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-xl border border-white/20 text-xs font-bold text-white">
                  <span>📞 084-367 300</span>
                  <a href="tel:084367300" className="underline text-blue-200 hover:text-white ml-1">Call</a>
                </div>
              )}

              {/* Social Channels */}
              <a
                href="https://www.facebook.com/share/1JLgBjXbhr/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-xs backdrop-blur-sm transition-all flex items-center gap-1.5 border border-white/10"
              >
                <span>Facebook</span>
              </a>

              <a
                href="https://www.linkedin.com/school/university-of-technology-sarawak-uts/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-xs backdrop-blur-sm transition-all flex items-center gap-1.5 border border-white/10"
              >
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/utsofficialswk?exln=YXBjYXp3NGlyMWN2"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-xs backdrop-blur-sm transition-all flex items-center gap-1.5 border border-white/10"
              >
                <span>Instagram</span>
              </a>

              {/* Privacy Policy */}
              {onOpenPrivacy && (
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="px-4 py-3 bg-white/5 hover:bg-white/15 text-blue-200 hover:text-white rounded-xl font-semibold text-xs transition-all flex items-center gap-1.5 border border-white/10 sm:ml-auto"
                >
                  <ShieldCheck className="w-4 h-4 text-blue-300" />
                  <span>Privacy Policy</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Auth Interceptor Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative"
            >
              <button 
                onClick={() => {
                  clearPendingStart();
                  setAuthError(null);
                  setShowAuthModal(false);
                }}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="p-8">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                    <Brain className="w-8 h-8 text-[#001e40]" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-headline font-bold text-center text-[#001e40] mb-2">
                  Welcome to UTSCRS
                </h3>
                <p className="text-center text-slate-500 mb-6 font-body">
                  Choose how you'd like to proceed with the personality assessment.
                </p>

                {authError && (
                  <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                    <span>{authError}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <button
                    onClick={handleGoogleSignIn}
                    disabled={isAuthenticating}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none shadow-sm"
                  >
                    {isAuthenticating ? (
                       <motion.div
                         animate={{ rotate: 360 }}
                         transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                         className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full"
                       />
                    ) : (
                      <>
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Sign in with Google
                      </>
                    )}
                  </button>

                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-4 text-xs text-slate-400 font-medium">OR</span>
                    </div>
                  </div>

                  <button
                    onClick={proceedToAssessment}
                    disabled={isAuthenticating}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#f8f9fa] border border-transparent text-[#001e40] rounded-xl font-bold hover:bg-slate-100 hover:border-slate-200 transition-all active:scale-[0.98] shadow-sm disabled:opacity-50 disabled:pointer-events-none"
                  >
                    <User className="w-5 h-5" />
                    Continue as Guest
                  </button>
                </div>
                
                <p className="mt-6 text-xs text-center text-slate-400 leading-relaxed">
                  Signing in allows you to save your assessment results and access them later across devices.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
