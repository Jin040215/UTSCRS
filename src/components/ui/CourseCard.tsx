import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, GraduationCap, Info, Sparkles } from 'lucide-react';
import { Recommendation, PersonalityScores } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { generateCourseRationale } from '../../services/ai';

interface CourseCardProps {
  recommendation: Recommendation;
  rank: number;
  isTop: boolean;
  userScores?: PersonalityScores;
}

export const CourseCard: React.FC<CourseCardProps> = ({ recommendation, rank, isTop, userScores }) => {
  const [isExpanded, setIsExpanded] = useState(isTop);
  const [aiRationale, setAiRationale] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const { t } = useLanguage();

  const translatedCourse = t(`courses.${recommendation.course}`);
  const translatedCategory = t(`categories.${recommendation.category}`);

  useEffect(() => {
    if (isTop && isExpanded && !aiRationale && !isAiLoading && userScores && recommendation.targetScores) {
      const fetchRationale = async () => {
        setIsAiLoading(true);
        try {
          const rationale = await generateCourseRationale(
            recommendation.course,
            userScores,
            recommendation.targetScores!
          );
          setAiRationale(rationale);
        } catch (e) {
          setAiRationale("Your unique personality traits align strongly with the core outcomes of this degree programme.");
        } finally {
          setIsAiLoading(false);
        }
      };
      fetchRationale();
    }
  }, [isTop, isExpanded, aiRationale, isAiLoading, userScores, recommendation]);

  return (
    <motion.div
      layout
      className={`group bg-white rounded-xl transition-all duration-300 border border-slate-100 ${
        isTop 
          ? 'shadow-[0_40px_40px_rgba(0,30,64,0.06)] p-8' 
          : 'shadow-sm p-6 hover:bg-slate-50'
      }`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-lg ${isTop ? 'bg-[#001e40] text-white' : 'bg-slate-100 text-[#001e40]'}`}>
            <GraduationCap size={isTop ? 28 : 24} />
          </div>
          {rank <= 3 && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase inline-flex items-center shadow-xs ${
                rank === 1
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : rank === 2
                  ? 'bg-slate-200 text-slate-800 border border-slate-300'
                  : 'bg-orange-100 text-orange-900 border border-orange-200'
              }`}
            >
              TOP {rank}
            </span>
          )}
        </div>
        <div className="text-right">
          <span className={`block font-headline font-extrabold text-[#001e40] ${isTop ? 'text-4xl' : 'text-2xl'}`}>
            {recommendation.matchPercentage}%
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {t('results.match')}
          </span>
        </div>
      </div>

      <h3 className={`font-headline font-bold text-[#001e40] mb-1 ${isTop ? 'text-2xl' : 'text-xl'}`}>
        {translatedCourse !== `courses.${recommendation.course}` ? translatedCourse : recommendation.course}
      </h3>
      <p className="text-sm text-slate-500 mb-6">
        {translatedCategory !== `categories.${recommendation.category}` ? translatedCategory : recommendation.category}
      </p>

      <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mb-6">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${recommendation.matchPercentage}%` }}
          className={`h-full ${isTop ? 'bg-gradient-to-r from-[#001e40] to-[#003366]' : 'bg-slate-400'}`}
        />
      </div>

      {isTop && (
        <div className="space-y-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-[#001e40] font-bold text-sm hover:underline transition-all"
          >
            <Info size={16} />
            {isExpanded ? t('results.hideLogic') : t('results.whyFits')}
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <div className="pt-4 border-t border-slate-100 space-y-4">
                  {isAiLoading ? (
                    <div className="space-y-2 animate-pulse bg-slate-50 p-4 rounded-lg border border-slate-100">
                      <div className="h-3 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-3 bg-slate-200 rounded w-full"></div>
                      <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                    </div>
                  ) : (
                    <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100 flex items-start gap-3 w-full h-auto">
                      <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                      <p className="text-sm text-slate-700 leading-relaxed font-medium break-words whitespace-normal flex-1">
                        {aiRationale || t('results.logicDesc').replace('{course}', translatedCourse !== `courses.${recommendation.course}` ? translatedCourse : recommendation.course)}
                      </p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 rounded-lg border-l-4 border-[#001e40]">
                      <h4 className="text-[10px] font-bold text-[#001e40] uppercase tracking-tighter mb-1">
                        {t('results.traitSynergy')}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {t('results.traitSynergyDesc')}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border-l-4 border-[#003366]">
                      <h4 className="text-[10px] font-bold text-[#001e40] uppercase tracking-tighter mb-1">
                        {t('results.academicPotential')}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {t('results.academicPotentialDesc').replace('{category}', translatedCategory !== `categories.${recommendation.category}` ? translatedCategory : recommendation.category)}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}

