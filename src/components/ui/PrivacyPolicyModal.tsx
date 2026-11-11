import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();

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
            className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden relative border border-slate-100"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#001e40] to-[#003366] text-white p-6 shrink-0 relative">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <Shield className="w-5 h-5 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-xl font-headline font-bold">
                    {language === 'zh' ? '隐私政策' : language === 'ms' ? 'Dasar Privasi' : 'Privacy Policy'}
                  </h3>
                  <p className="text-xs text-blue-100/80">
                    UTS Programme Recommendation System • Last Updated: November 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-slate-700 font-body text-sm leading-relaxed">
              {/* Introduction */}
              <div className="bg-blue-50/60 border border-blue-100 p-4 rounded-xl text-slate-700">
                <p>
                  Welcome to the <strong>UTS Programme Recommendation System</strong>. This platform is designed to help prospective students discover academic pathways at the University of Technology Sarawak (UTS) that align with their personal strengths.
                </p>
                <p className="mt-2 text-slate-600 text-xs">
                  This Privacy Policy explains what information we collect, how we use it, and how we protect your privacy when you use our system.
                </p>
              </div>

              {/* Section 1 */}
              <div>
                <h4 className="font-headline font-bold text-base text-[#001e40] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center shrink-0">1</span>
                  Information We Collect
                </h4>
                <p className="text-slate-600 mb-2">
                  Depending on how you choose to use the system, we collect the following types of information:
                </p>
                <ul className="space-y-2 pl-4 list-disc marker:text-blue-600">
                  <li>
                    <strong>Account Information:</strong> If you choose to "Sign in with Google," we securely receive your basic profile information (Name, Email Address, and Profile Picture) directly from Google to create your account.
                  </li>
                  <li>
                    <strong>Demographic Data:</strong> Before calculating your results, we ask for basic educational and demographic details, including your age group, gender identity (which includes a "Prefer not to say" option), and current educational qualification (e.g., SPM, STPM, Foundation).
                  </li>
                  <li>
                    <strong>Assessment Data:</strong> We collect your responses to the 50-item personality questionnaire to calculate your Big Five Personality Traits (Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism).
                  </li>
                </ul>
              </div>

              {/* Section 2 */}
              <div>
                <h4 className="font-headline font-bold text-base text-[#001e40] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center shrink-0">2</span>
                  How We Use Your Information
                </h4>
                <p className="text-slate-600 mb-2">
                  We strictly use the data we collect to provide and improve your academic counselling experience:
                </p>
                <ul className="space-y-2 pl-4 list-disc marker:text-blue-600">
                  <li>
                    <strong>To Generate Recommendations:</strong> Your assessment data is processed by our algorithm to match your personality profile with suitable UTS degree programmes.
                  </li>
                  <li>
                    <strong>To Provide Automated Counselling:</strong> Your numerical trait scores and matched programme are sent securely to an Artificial Intelligence service (Google Gemini) to generate a personalised, written explanation of why the programme fits you. <em>(Note: Your name and email are <strong>never</strong> sent to the AI).</em>
                  </li>
                  <li>
                    <strong>To Assist UTS Counsellors:</strong> If you log in with an account, your results and contact details are accessible to authorised staff in the UTS Marketing and Student Recruitment Department. This allows our academic counsellors to provide you with high-quality, data-driven advice during university intake periods.
                  </li>
                </ul>
              </div>

              {/* Section 3 */}
              <div>
                <h4 className="font-headline font-bold text-base text-[#001e40] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center shrink-0">3</span>
                  Guest Users vs. Registered Users
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                    <h5 className="font-bold text-[#001e40] text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-slate-500" />
                      Guest Mode
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      If you select "Continue as Guest," you can take the assessment completely anonymously. Your demographic and assessment data will be processed to show your results, but it will <strong>not</strong> be permanently saved to our database. Once you leave the page, your data is gone.
                    </p>
                  </div>

                  <div className="p-3.5 bg-blue-50/50 border border-blue-200 rounded-xl">
                    <h5 className="font-bold text-[#001e40] text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Lock className="w-4 h-4 text-blue-600" />
                      Logged-In Users
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      If you sign in via Google, your assessment history is saved to our secure cloud database so you can track your results over time and receive follow-up guidance from UTS staff.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 4 */}
              <div>
                <h4 className="font-headline font-bold text-base text-[#001e40] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center shrink-0">4</span>
                  Data Storage and Security
                </h4>
                <p className="text-slate-600">
                  Your data is securely stored on <strong>Google Firebase</strong>, a globally recognised cloud database. Access to your personal assessment records is strictly protected by role-based security rules. Only you (via your Profile Page) and authorised UTS administrative staff (via a protected, hidden portal) can view your saved data.
                </p>
              </div>

              {/* Section 5 */}
              <div>
                <h4 className="font-headline font-bold text-base text-[#001e40] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center shrink-0">5</span>
                  Your Rights and Choices
                </h4>
                <p className="text-slate-600 mb-2">
                  You have full control over the data you save on our platform:
                </p>
                <ul className="space-y-2 pl-4 list-disc marker:text-blue-600">
                  <li>
                    <strong>View Your Data:</strong> You can view your past personality scores and programme recommendations at any time by visiting your Profile page.
                  </li>
                  <li>
                    <strong>Delete Your Data:</strong> You have the right to permanently delete any past assessment record. Simply click the red "Trash" icon next to a test result on your Profile page, and it will be immediately and permanently erased from our database.
                  </li>
                  <li>
                    <strong>Sign Out:</strong> You can securely end your session at any time by clicking "Sign Out."
                  </li>
                </ul>
              </div>

              {/* Section 6 */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <h4 className="font-headline font-bold text-base text-[#001e40] mb-1.5 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 text-xs font-bold flex items-center justify-center shrink-0">6</span>
                  Contact Us
                </h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  If you have any questions or concerns regarding this privacy policy, how your data is handled, or your academic recommendations, please contact the <strong>UTS Marketing and Student Recruitment Department</strong> at the University of Technology Sarawak.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#001e40] text-white rounded-xl font-bold text-xs hover:bg-[#003366] transition-colors shadow-sm"
              >
                {language === 'zh' ? '关闭' : language === 'ms' ? 'Tutup' : 'Close'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
