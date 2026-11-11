import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lightbulb, Cog, MessageSquare, HeartHandshake, CloudRain, 
  X, Sparkles, ChevronRight, ArrowRight, Info, CheckCircle2,
  BookOpen, Compass
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export type TraitKey = 'O' | 'C' | 'E' | 'A' | 'N';

interface TraitData {
  key: TraitKey;
  symbol: string;
  fullName: {
    en: string;
    ms: string;
    zh: string;
  };
  shortTag: {
    en: string;
    ms: string;
    zh: string;
  };
  officialPdfDescription: {
    en: string;
    ms: string;
    zh: string;
  };
  characteristics: {
    en: string[];
    ms: string[];
    zh: string[];
  };
  utsAcademicAlignment: {
    en: string;
    ms: string;
    zh: string;
  };
  suitableFields: {
    en: string[];
    ms: string[];
    zh: string[];
  };
  theme: {
    bgLight: string;
    border: string;
    activeBorder: string;
    badgeBg: string;
    textColor: string;
    gradient: string;
    ringColor: string;
    dotColor: string;
  };
}

export const TRAITS_DATA: Record<TraitKey, TraitData> = {
  O: {
    key: 'O',
    symbol: 'O',
    fullName: {
      en: 'Openness to Experience (O)',
      ms: 'Keterbukaan terhadap Pengalaman (O)',
      zh: '经验开放性 (O)'
    },
    shortTag: {
      en: 'Curiosity & Creativity',
      ms: 'Rasa Ingin Tahu & Kreativiti',
      zh: '求知欲与创造力'
    },
    officialPdfDescription: {
      en: 'Openness to Experience (O) reflects intellectual curiosity, creativity, and the preference of an individual for novelty.',
      ms: 'Keterbukaan terhadap Pengalaman (O) mencerminkan rasa ingin tahu intelektual, kreativiti, dan keutamaan individu untuk kebaharuan.',
      zh: '经验开放性 (O) 反映了个体的求知欲、创造力以及对新奇事物的偏好。'
    },
    characteristics: {
      en: ['Intellectual Curiosity', 'Creative Imagination', 'Appreciation for Novelty', 'Abstract Problem-Solving'],
      ms: ['Rasa Ingin Tahu Intelek', 'Imaginasi Kreatif', 'Menghargai Idea Baharu', 'Penyelesaian Masalah Abstrak'],
      zh: ['学术求知欲', '创造性想象力', '探索新奇事物', '抽象逻辑思维']
    },
    utsAcademicAlignment: {
      en: 'Students with high Openness thrive in programmes requiring inventive thinking, conceptual design, and emerging technologies.',
      ms: 'Pelajar dengan Keterbukaan tinggi cemerlang dalam program yang memerlukan pemikiran reka cipta, reka bentuk konseptual, dan teknologi baharu.',
      zh: '高开放性的学生在需要创新思维、概念设计和新兴科技的专业课程中表现尤为卓越。'
    },
    suitableFields: {
      en: ['Computer Science', 'Architecture', 'Creative Digital Media', 'Industrial Design', 'Mobile Game Development'],
      ms: ['Sains Komputer', 'Seni Bina', 'Media Digital Kreatif', 'Reka Bentuk Perindustrian', 'Pembangunan Permainan Mudah Alih'],
      zh: ['计算机科学', '建筑学', '创意数字媒体', '工业设计', '移动游戏开发']
    },
    theme: {
      bgLight: 'bg-amber-50/70',
      border: 'border-amber-200/80',
      activeBorder: 'border-amber-500',
      badgeBg: 'bg-amber-500 text-white',
      textColor: 'text-amber-800',
      gradient: 'from-amber-500 to-amber-600',
      ringColor: 'ring-amber-400/40',
      dotColor: 'bg-amber-500'
    }
  },
  C: {
    key: 'C',
    symbol: 'C',
    fullName: {
      en: 'Conscientiousness (C)',
      ms: 'Kesedaran / Ketelitian (C)',
      zh: '尽责性 (C)'
    },
    shortTag: {
      en: 'Organisation & Discipline',
      ms: 'Organisasi & Disiplin',
      zh: '自律与组织规划'
    },
    officialPdfDescription: {
      en: 'Conscientiousness (C) measures self-discipline, goal-directed behaviour, and organisational skills.',
      ms: 'Kesedaran (C) mengukur disiplin diri, tingkah laku bermatlamat, dan kemahiran organisasi.',
      zh: '尽责性 (C) 衡量个人的自律性、目标导向行为以及组织规划能力。'
    },
    characteristics: {
      en: ['Self-Discipline', 'Goal-Directed Behaviour', 'Organisational Skills', 'Methodical Attention to Detail'],
      ms: ['Disiplin Diri Tinggi', 'Bermatlamat Jelas', 'Kemahiran Organisasi', 'Tumpuan Teliti terhadap Perincian'],
      zh: ['高度自律性', '明确的目标导向', '严谨的组织力', '一丝不苟的细节把控']
    },
    utsAcademicAlignment: {
      en: 'Crucial for rigorous technical, structural, and financial disciplines that require precision, compliance, and sustained focus.',
      ms: 'Sangat penting untuk disiplin teknikal, struktur, dan kewangan yang memerlukan ketepatan, pematuhan, dan tumpuan berterusan.',
      zh: '对于需要极高精度、规范执行和持续专注力的工程技术、结构设计及财务审计类专业至关重要。'
    },
    suitableFields: {
      en: ['Civil Engineering', 'Accountancy', 'Quantity Surveying', 'Occupational Safety & Health', 'Electrical Engineering'],
      ms: ['Kejuruteraan Awam', 'Perakaunan', 'Ukur Bahan', 'Keselamatan & Kesihatan Pekerjaan', 'Kejuruteraan Elektrik'],
      zh: ['土木工程', '会计学', '工料测量', '职业安全与健康', '电气工程']
    },
    theme: {
      bgLight: 'bg-rose-50/70',
      border: 'border-rose-200/80',
      activeBorder: 'border-rose-500',
      badgeBg: 'bg-rose-500 text-white',
      textColor: 'text-rose-800',
      gradient: 'from-rose-500 to-rose-600',
      ringColor: 'ring-rose-400/40',
      dotColor: 'bg-rose-500'
    }
  },
  E: {
    key: 'E',
    symbol: 'E',
    fullName: {
      en: 'Extraversion (E)',
      ms: 'Ekstraversi (E)',
      zh: '外向性 (E)'
    },
    shortTag: {
      en: 'Sociability & Leadership',
      ms: 'Keramahan & Kepimpinan',
      zh: '社交与表达活力'
    },
    officialPdfDescription: {
      en: 'Extraversion (E) evaluates sociability, assertiveness, and emotional expressiveness of an individual.',
      ms: 'Ekstraversi (E) menilai tahap keramahan, ketegasan diri, dan ekspresi emosi seseorang individu.',
      zh: '外向性 (E) 评估个体的社交能力、果断自信度以及情绪表达能力。'
    },
    characteristics: {
      en: ['Sociability & Warmth', 'Assertiveness in Groups', 'Emotional Expressiveness', 'Collaborative Energy'],
      ms: ['Keramahan & Keterbukaan', 'Ketegasan dalam Kumpulan', 'Ekspresi Emosi Positif', 'Tenaga Kerjasama'],
      zh: ['社交热情', '群体领导力与果断', '积极情绪感染力', '跨领域沟通协调']
    },
    utsAcademicAlignment: {
      en: 'Fosters leadership, stakeholder communication, and enterprise initiatives in commercial and management settings.',
      ms: 'Memupuk kepimpinan, komunikasi pihak berkepentingan, dan inisiatif keusahawanan dalam pengurusan komersial.',
      zh: '为商业管理、市场拓展和跨部门团队领导提供核心动力，契合现代企业战略环境。'
    },
    suitableFields: {
      en: ['Business Administration', 'Marketing', 'Technology Management', 'Creative Media Direction'],
      ms: ['Pentadbiran Perniagaan', 'Pemasaran', 'Pengurusan Teknologi', 'Pengarahan Media Kreatif'],
      zh: ['工商管理', '市场营销', '技术管理', '创意媒体统筹']
    },
    theme: {
      bgLight: 'bg-purple-50/70',
      border: 'border-purple-200/80',
      activeBorder: 'border-purple-500',
      badgeBg: 'bg-purple-600 text-white',
      textColor: 'text-purple-800',
      gradient: 'from-purple-600 to-purple-700',
      ringColor: 'ring-purple-400/40',
      dotColor: 'bg-purple-600'
    }
  },
  A: {
    key: 'A',
    symbol: 'A',
    fullName: {
      en: 'Agreeableness (A)',
      ms: 'Kebersetujuan (A)',
      zh: '宜人性 (A)'
    },
    shortTag: {
      en: 'Empathy & Harmony',
      ms: 'Empati & Keharmonian',
      zh: '同理心与团队和谐'
    },
    officialPdfDescription: {
      en: 'Agreeableness (A) indicates a person’s tendency towards cooperation, empathy, and social harmony.',
      ms: 'Kebersetujuan (A) menunjukkan kecenderungan seseorang terhadap kerjasama, empati, dan keharmonian sosial.',
      zh: '宜人性 (A) 代表一个人倾向于合作、同理心以及追求人际和谐的特质。'
    },
    characteristics: {
      en: ['Cooperative Mindset', 'Deep Empathy for Others', 'Commitment to Harmony', 'Trust & Supportiveness'],
      ms: ['Pemikiran Kerjasama', 'Empati Mendalam', 'Komitmen Keharmonian Sosial', 'Kepercayaan & Sokongan'],
      zh: ['团队合作导向', '深度同理心', '追求人际和谐', '值得信赖与支持他人']
    },
    utsAcademicAlignment: {
      en: 'Essential for human-centred design, collaborative workplace safety, and managing multidisciplinary project teams.',
      ms: 'Penting untuk reka bentuk berpusatkan manusia, keselamatan tempat kerja kolaboratif, dan pengurusan pasukan pelbagai disiplin.',
      zh: '以人为本的设计理念、工作场所安全健康守护以及跨学科协同合作的基石。'
    },
    suitableFields: {
      en: ['Occupational Safety & Health', 'Interior Design', 'Food Technology', 'Human Resource Management'],
      ms: ['Keselamatan & Kesihatan Pekerjaan', 'Reka Bentuk Dalaman', 'Teknologi Makanan', 'Pengurusan Sumber Manusia'],
      zh: ['职业安全与健康', '室内设计', '食品科技', '人力资源管理']
    },
    theme: {
      bgLight: 'bg-emerald-50/70',
      border: 'border-emerald-200/80',
      activeBorder: 'border-emerald-500',
      badgeBg: 'bg-emerald-600 text-white',
      textColor: 'text-emerald-800',
      gradient: 'from-emerald-500 to-emerald-600',
      ringColor: 'ring-emerald-400/40',
      dotColor: 'bg-emerald-600'
    }
  },
  N: {
    key: 'N',
    symbol: 'N',
    fullName: {
      en: 'Neuroticism (N)',
      ms: 'Neurotisisme / Kestabilan Emosi (N)',
      zh: '情绪敏感度 / 神经质 (N)'
    },
    shortTag: {
      en: 'Stress Resilience & Stability',
      ms: 'Daya Tahan Tekanan & Kestabilan',
      zh: '抗压抗挫与情绪韧性'
    },
    officialPdfDescription: {
      en: 'Neuroticism (N) assesses the tendency to experience negative emotions such as anxiety, vulnerability, and stress.',
      ms: 'Neurotisisme (N) menilai kecenderungan untuk mengalami emosi negatif seperti keresahan, kelemahan, dan tekanan.',
      zh: '情绪神经质 (N) 评估个体经历负面情绪（如焦虑、脆弱和压力）的倾向。'
    },
    characteristics: {
      en: ['Emotional Sensitivity', 'Stress Responsiveness', 'Risk Vigilance', 'Calm vs. Dynamic Awareness'],
      ms: ['Sensitiviti Emosi', 'Tindak Balas Tekanan', 'Kewaspadaan Risiko', 'Ketenangan & Daya Tahan'],
      zh: ['情绪感知敏锐度', '压力应对弹性', '风险预警警惕性', '冷静沉着力']
    },
    utsAcademicAlignment: {
      en: 'A lower score reflects calm emotional stability and high resilience in handling complex engineering and academic pressures.',
      ms: 'Skor yang lebih rendah mencerminkan kestabilan emosi yang tenang dan daya tahan tinggi dalam menangani cabaran kejuruteraan.',
      zh: '较低的分数代表沉着稳定的心态与高韧性，能从容应对工程调试与高强度的学业攻坚挑战。'
    },
    suitableFields: {
      en: ['Mechanical Engineering', 'Marine Engineering Technology', 'Complex Software Engineering', 'Risk & Property Management'],
      ms: ['Kejuruteraan Mekanikal', 'Teknologi Kejuruteraan Marin', 'Kejuruteraan Perisian Kompleks', 'Pengurusan Harta & Risiko'],
      zh: ['机械工程', '海洋工程技术', '高难度软件工程', '房地产与资产风险管理']
    },
    theme: {
      bgLight: 'bg-sky-50/70',
      border: 'border-sky-200/80',
      activeBorder: 'border-sky-500',
      badgeBg: 'bg-sky-600 text-white',
      textColor: 'text-sky-800',
      gradient: 'from-sky-500 to-sky-600',
      ringColor: 'ring-sky-400/40',
      dotColor: 'bg-sky-600'
    }
  }
};

const TRAIT_KEYS: TraitKey[] = ['O', 'C', 'E', 'A', 'N'];

export const BigFiveModel: React.FC = () => {
  const { language } = useLanguage();
  const [selectedTraitKey, setSelectedTraitKey] = useState<TraitKey | null>(null);

  const getTraitIcon = (key: TraitKey, className = "w-6 h-6") => {
    switch (key) {
      case 'O':
        return <Lightbulb className={className} />;
      case 'C':
        return <Cog className={className} />;
      case 'E':
        return <MessageSquare className={className} />;
      case 'A':
        return <HeartHandshake className={className} />;
      case 'N':
        return <CloudRain className={className} />;
    }
  };

  const selectedTrait = selectedTraitKey ? TRAITS_DATA[selectedTraitKey] : null;

  // Radar points calculation for the visual SVG pentagon
  // Coordinates are mapped in a 360x360 SVG viewBox (center at 180, 180, radius 130)
  // Angles: O (top: -90 deg), C (right-top: -18 deg), E (right-bottom: 54 deg), A (left-bottom: 126 deg), N (left-top: 198 deg)
  const angles = [-90, -18, 54, 126, 198];
  const center = 180;
  const maxR = 125;

  const getCoordinates = (index: number, valueRatio: number) => {
    const angleRad = (angles[index] * Math.PI) / 180;
    const r = maxR * valueRatio;
    return {
      x: center + r * Math.cos(angleRad),
      y: center + r * Math.sin(angleRad),
    };
  };

  // Sample profile data for the visual illustration (matches the PDF illustration: User vs Ideal)
  const idealRatios = [0.9, 0.85, 0.75, 0.8, 0.7]; // O, C, E, A, N
  const userRatios = [0.8, 0.95, 0.65, 0.75, 0.6];

  const buildPolygonPoints = (ratios: number[]) => {
    return ratios
      .map((r, i) => {
        const { x, y } = getCoordinates(i, r);
        return `${x},${y}`;
      })
      .join(' ');
  };

  const currentLang = (language === 'zh' || language === 'ms') ? language : 'en';

  return (
    <div className="w-full">
      {/* Interactive Trait Cards Grid with Central Visual */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-100">
        
        {/* Instruction Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-blue-50 text-[#001e40] flex items-center justify-center font-bold text-xs shadow-inner">
              <Compass className="w-4 h-4 text-blue-600" />
            </span>
            <div>
              <h3 className="font-headline font-bold text-lg text-[#001e40]">
                {currentLang === 'zh' ? '交互式大五人格探索器' : currentLang === 'ms' ? 'Peneroka Interaktif Sifat Lima Besar' : 'Interactive Big Five Explorer'}
              </h3>
              <p className="text-xs text-slate-500">
                {currentLang === 'zh'
                  ? '点击下方任意特质，即可弹出查看其核心定义与学术专业匹配。'
                  : currentLang === 'ms'
                  ? 'Klik pada mana-mana sifat personaliti untuk melihat definisi dan padanan kursus UTS.'
                  : 'Click on any personality trait below to pop up its definition and UTS programme synergy.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200/60 text-[11px] font-semibold text-slate-600">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
            <span>
              {currentLang === 'zh' ? '点击查看详细说明' : currentLang === 'ms' ? 'Klik untuk huraian' : 'Click a trait to expand'}
            </span>
          </div>
        </div>

        {/* 5 Trait Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-10">
          {TRAIT_KEYS.map((key) => {
            const trait = TRAITS_DATA[key];
            const isHoveredOrActive = selectedTraitKey === key;
            return (
              <motion.button
                key={key}
                type="button"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedTraitKey(key)}
                className={`group relative text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full ${trait.theme.bgLight} ${trait.theme.border} hover:shadow-md hover:border-slate-300 ${
                  isHoveredOrActive ? `ring-2 ${trait.theme.ringColor} shadow-md` : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`w-9 h-9 rounded-xl font-headline font-extrabold text-sm flex items-center justify-center shadow-sm ${trait.theme.badgeBg}`}>
                      {trait.symbol}
                    </span>
                    <div className="text-slate-400 group-hover:text-[#001e40] transition-colors">
                      {getTraitIcon(key, "w-5 h-5")}
                    </div>
                  </div>

                  <h4 className="font-headline font-bold text-sm text-[#001e40] mb-1 group-hover:text-blue-900 transition-colors">
                    {trait.fullName[currentLang].split('(')[0].trim()}
                  </h4>
                  <p className="text-[11px] font-medium text-slate-500 line-clamp-1">
                    {trait.shortTag[currentLang]}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center justify-between text-[11px] font-bold text-[#001e40]">
                  <span className="group-hover:underline">
                    {currentLang === 'zh' ? '点击查看' : currentLang === 'ms' ? 'Ketahui lagi' : 'Explore trait'}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Central Visual Showcase (Inspired by PDF & Reference Image) */}
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Text / Guide */}
          <div className="max-w-md space-y-3.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-blue-900 text-[11px] font-bold tracking-wide uppercase">
              <BookOpen className="w-3 h-3 text-blue-700" />
              <span>{currentLang === 'zh' ? '系统科学模型' : currentLang === 'ms' ? 'Model Rangka Kerja Saintifik' : 'Scientific Framework'}</span>
            </div>
            
            <h4 className="text-xl sm:text-2xl font-headline font-bold text-[#001e40]">
              {currentLang === 'zh'
                ? '以五维人格模型，精准锚定学术潜能'
                : currentLang === 'ms'
                ? 'Pemetaan Potensi Akademik Menggunakan Model Lima Sifat'
                : 'Mapping Academic Potential through 5 Psychological Dimensions'}
            </h4>
            
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-body">
              {currentLang === 'zh'
                ? 'UTS 课程推荐系统通过五大人格特质（OCEAN）的 50 题科学量表，将您的心理偏好与大学 18 项专业学术阈值进行多维曼哈顿距离比对，助您找到最契合的升学归宿。'
                : currentLang === 'ms'
                ? 'Sistem UTS CRS memetakan profil personaliti anda (OCEAN) melalui 50 soalan psikometrik saintifik untuk diselaraskan dengan keperluan kursus ijazah UTS.'
                : 'The system maps your 50-item psychometric assessment against the established thresholds of UTS degree programmes using mathematical distance algorithms.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                {currentLang === 'zh' ? '学生个性得分' : currentLang === 'ms' ? 'Skor Pelajar' : 'Student Score'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                {currentLang === 'zh' ? '专业理想阈值' : currentLang === 'ms' ? 'Skor Sasaran Kursus' : 'Programme Threshold'}
              </span>
            </div>
          </div>

          {/* Right: SVG Pentagon Radar Graphic (Exact Replica Style of PDF) */}
          <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
            <svg viewBox="0 0 360 360" className="w-full h-full overflow-visible drop-shadow-sm">
              {/* Background Concentric Pentagons (10, 20, 30, 40, 50) */}
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((ratio, idx) => (
                <polygon
                  key={idx}
                  points={buildPolygonPoints([ratio, ratio, ratio, ratio, ratio])}
                  fill={idx === 4 ? '#ffffff' : 'none'}
                  stroke="#e2e8f0"
                  strokeWidth="1.2"
                  strokeDasharray={idx === 4 ? 'none' : '3,3'}
                />
              ))}

              {/* Axis lines from center to each vertex */}
              {angles.map((_, i) => {
                const { x, y } = getCoordinates(i, 1.0);
                return (
                  <line
                    key={i}
                    x1={center}
                    y1={center}
                    x2={x}
                    y2={y}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Grid Number Labels (0, 10, 20, 30, 40, 50) */}
              {[10, 20, 30, 40, 50].map((val, idx) => {
                const r = (val / 50) * maxR;
                return (
                  <text
                    key={idx}
                    x={center + 5}
                    y={center - r + 3}
                    fill="#94a3b8"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                );
              })}

              {/* Ideal Score Polygon (Golden/Amber glow) */}
              <polygon
                points={buildPolygonPoints(idealRatios)}
                fill="rgba(251, 191, 36, 0.28)"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* User Score Polygon (Blue accent) */}
              <polygon
                points={buildPolygonPoints(userRatios)}
                fill="rgba(37, 99, 235, 0.2)"
                stroke="#2563eb"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Interactive Vertex Nodes for the 5 Traits */}
              {TRAIT_KEYS.map((key, i) => {
                const { x, y } = getCoordinates(i, 1.18);
                const trait = TRAITS_DATA[key];
                const isSelected = selectedTraitKey === key;
                return (
                  <g
                    key={key}
                    className="cursor-pointer transition-transform hover:scale-110"
                    onClick={() => setSelectedTraitKey(key)}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 18 : 16}
                      className={`${trait.theme.badgeBg} transition-all duration-200 drop-shadow`}
                    />
                    <text
                      x={x}
                      y={y + 5}
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="800"
                      textAnchor="middle"
                      fontFamily="sans-serif"
                    >
                      {trait.symbol}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* POP-UP MODAL: Pops up the short description when a user clicks a trait */}
      <AnimatePresence>
        {selectedTrait && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedTraitKey(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative border border-slate-100 flex flex-col max-h-[90vh]"
            >
              {/* Header with vibrant gradient & icon */}
              <div className={`p-6 sm:p-7 bg-gradient-to-r ${selectedTrait.theme.gradient} text-white relative shrink-0`}>
                <button
                  type="button"
                  onClick={() => setSelectedTraitKey(null)}
                  className="absolute top-5 right-5 p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
                    {getTraitIcon(selectedTrait.key, "w-8 h-8 text-white")}
                  </div>
                  <div>
                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider mb-1">
                      {currentLang === 'zh' ? '大五人格模型维度' : currentLang === 'ms' ? 'Dimensi Model Lima Sifat' : 'Big Five Model Dimension'}
                    </div>
                    <h3 className="text-2xl font-headline font-extrabold text-white">
                      {selectedTrait.fullName[currentLang]}
                    </h3>
                  </div>
                </div>

                {/* Quick Trait Navigation Tabs inside Modal Header */}
                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/20 overflow-x-auto pb-1">
                  <span className="text-[11px] font-bold text-white/70 uppercase tracking-wider shrink-0 mr-1">
                    {currentLang === 'zh' ? '切换特质:' : currentLang === 'ms' ? 'Pilih Sifat:' : 'Switch Trait:'}
                  </span>
                  {TRAIT_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setSelectedTraitKey(k)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        selectedTraitKey === k
                          ? 'bg-white text-slate-900 shadow-md scale-105'
                          : 'bg-white/10 hover:bg-white/25 text-white'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modal Body with the Official PDF Definition */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-slate-700 font-body">
                
                {/* PDF Definition Callout */}
                <div className={`p-5 rounded-2xl border ${selectedTrait.theme.bgLight} ${selectedTrait.theme.border} relative`}>
                  <div className="flex items-start gap-3">
                    <Info className={`w-5 h-5 shrink-0 mt-0.5 ${selectedTrait.theme.textColor}`} />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        {currentLang === 'zh' ? '官方模型释义' : currentLang === 'ms' ? 'Huraian Rasmi Model' : 'Official Framework Definition'}
                      </h4>
                      <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed font-headline">
                        “{selectedTrait.officialPdfDescription[currentLang]}”
                      </p>
                    </div>
                  </div>
                </div>

                {/* Core Attributes */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    {currentLang === 'zh' ? '核心特质表现' : currentLang === 'ms' ? 'Ciri-Ciri Utama' : 'Core Characteristics'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedTrait.characteristics[currentLang].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Alignment to UTS Degree Programmes */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/70 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#001e40]">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>{currentLang === 'zh' ? '在 UTS 学术专业中的重要性' : currentLang === 'ms' ? 'Kepentingan Akademik di UTS' : 'Academic Alignment at UTS'}</span>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedTrait.utsAcademicAlignment[currentLang]}
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      {currentLang === 'zh' ? '高度匹配的 UTS 学位课程示例' : currentLang === 'ms' ? 'Contoh Kursus Padanan di UTS' : 'Matched UTS Degree Examples'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedTrait.suitableFields[currentLang].map((course, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-medium shadow-2xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
                <span className="text-xs text-slate-400">
                  {currentLang === 'zh' ? '大五人格测评（IPIP 50题）' : currentLang === 'ms' ? 'Berasaskan Penilaian IPIP 50-Item' : 'Based on 50-item IPIP Big Five Assessment'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTraitKey(null)}
                  className="px-5 py-2.5 bg-[#001e40] text-white rounded-xl text-xs font-bold hover:bg-[#003366] transition-colors shadow-sm"
                >
                  {currentLang === 'zh' ? '关闭' : currentLang === 'ms' ? 'Tutup' : 'Close'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
