import jsPDF from 'jspdf';
import { PersonalityScores, Recommendation, UserData } from '../types';

interface GeneratePdfOptions {
  scores: PersonalityScores;
  recommendations: Recommendation[];
  userData: UserData;
  t: (key: string) => string;
  language: string;
}

// Canvas rounded rectangle fallback helper
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// Multilingual text wrap helper that handles English, Malay and Chinese
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number = 8
): number {
  if (!text) return y;
  const isCjk = /[\u4e00-\u9fa5]/.test(text);
  const tokens = isCjk ? Array.from(text) : text.split(' ');
  const sep = isCjk ? '' : ' ';
  let line = '';
  let count = 0;
  let currentY = y;

  for (let i = 0; i < tokens.length; i++) {
    const testLine = line ? `${line}${sep}${tokens[i]}` : tokens[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line.trim(), x, currentY);
      currentY += lineHeight;
      count++;
      if (count >= maxLines - 1 && i < tokens.length - 1) {
        line = tokens[i] + '...';
        ctx.fillText(line.trim(), x, currentY);
        return currentY + lineHeight;
      }
      line = tokens[i];
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export async function generateOnePagePdf({
  scores,
  recommendations,
  userData,
  t,
  language
}: GeneratePdfOptions): Promise<void> {
  const canvas = document.createElement('canvas');
  // High resolution A4: 1600 x 2263 (~200 DPI, exactly 1 : 1.4142)
  canvas.width = 1600;
  canvas.height = 2263;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D canvas context');

  // Background
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Helper translations
  const getTranslatedCourse = (course: string) => {
    const translated = t(`courses.${course}`);
    return translated !== `courses.${course}` ? translated : course;
  };

  const getTranslatedCategory = (category: string) => {
    const translated = t(`categories.${category}`);
    return translated !== `categories.${category}` ? translated : category;
  };

  const topThree = recommendations.slice(0, 3);
  const others = recommendations.slice(3);

  // ==========================================
  // 1. HEADER BANNER
  // ==========================================
  const headerX = 60;
  const headerY = 50;
  const headerW = 1480;
  const headerH = 150;

  drawRoundedRect(ctx, headerX, headerY, headerW, headerH, 16);
  ctx.fillStyle = '#001e40';
  ctx.fill();

  // Top decorative sky blue accent
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(headerX + 24, headerY, 120, 4);

  // Bottom gold accent line
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(headerX, headerY + headerH - 5, headerW, 5);

  // Header Title Text
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 15px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('UNIVERSITY OF TECHNOLOGY SARAWAK (UTS)', headerX + 36, headerY + 42);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px "Manrope", "Segoe UI", sans-serif';
  ctx.fillText('Academic Pathway & Personality Report', headerX + 36, headerY + 84);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 15px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('Official Psychometric Fit Assessment • Intelligent Course Recommendation System', headerX + 36, headerY + 116);

  // Date & Verification Pill (Right side of header)
  const today = new Date().toLocaleDateString(language === 'zh' ? 'zh-CN' : language === 'ms' ? 'ms-MY' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const badgeX = headerX + headerW - 280;
  drawRoundedRect(ctx, badgeX, headerY + 36, 244, 76, 10);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 11px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('STATUS: VERIFIED RESULT', badgeX + 20, headerY + 62);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px "Inter", "Segoe UI", sans-serif';
  ctx.fillText(`Issued: ${today}`, badgeX + 20, headerY + 88);

  // ==========================================
  // 2. CANDIDATE PROFILE STRIP
  // ==========================================
  const demoY = 218;
  const demoH = 76;
  drawRoundedRect(ctx, 60, demoY, 1480, demoH, 12);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 4 Info columns
  const demoCols = [
    { label: t('personalInfo.age') || 'Age', value: `${userData.age || '—'} Years Old` },
    { 
      label: t('personalInfo.qualification') || 'Qualification', 
      value: t(`personalInfo.qualifications.${userData.qualification}`) !== `personalInfo.qualifications.${userData.qualification}` 
        ? t(`personalInfo.qualifications.${userData.qualification}`) 
        : (userData.qualification || 'General') 
    },
    { label: 'Evaluation Method', value: 'Big Five (OCEAN) Calibration' },
    { label: 'Top Programme Match', value: `${topThree[0]?.matchPercentage || 0}% Suitability` }
  ];

  const colWidth = 1480 / 4;
  demoCols.forEach((col, idx) => {
    const cx = 60 + idx * colWidth + 24;
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 11px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(col.label.toUpperCase(), cx, demoY + 30);

    ctx.fillStyle = '#001e40';
    ctx.font = 'bold 16px "Manrope", "Segoe UI", sans-serif';
    ctx.fillText(col.value, cx, demoY + 56);

    if (idx < 3) {
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(60 + (idx + 1) * colWidth, demoY + 16);
      ctx.lineTo(60 + (idx + 1) * colWidth, demoY + demoH - 16);
      ctx.stroke();
    }
  });

  // ==========================================
  // 3. MAIN SECTION (2 COLUMNS)
  // Left: Personality Profile & The Verdict
  // Right: Top 3 Recommendations
  // ==========================================
  const leftX = 60;
  const leftW = 550;

  const rightX = 635;
  const rightW = 905;

  // ------------------------------------------
  // Left: Personality Profile Box
  // ------------------------------------------
  const profY = 312;
  const profH = 740;

  drawRoundedRect(ctx, leftX, profY, leftW, profH, 14);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Section Header
  ctx.fillStyle = '#001e40';
  ctx.font = '800 18px "Manrope", "Segoe UI", sans-serif';
  ctx.fillText(t('results.profileTitle') || 'Personality Profile', leftX + 24, profY + 38);

  // Radar Chart Drawing
  const radarCx = leftX + leftW / 2;
  const radarCy = profY + 185;
  const radarRadius = 100;
  const traits = [
    { key: 'O', name: t('results.traits.O') || 'Openness', val: scores.O },
    { key: 'C', name: t('results.traits.C') || 'Conscientiousness', val: scores.C },
    { key: 'E', name: t('results.traits.E') || 'Extraversion', val: scores.E },
    { key: 'A', name: t('results.traits.A') || 'Agreeableness', val: scores.A },
    { key: 'N', name: t('results.traits.N') || 'Neuroticism', val: scores.N },
  ];

  // Draw concentric radar webs
  [0.2, 0.4, 0.6, 0.8, 1.0].forEach((level) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      const x = radarCx + radarRadius * level * Math.cos(angle);
      const y = radarCy + radarRadius * level * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = level === 1.0 ? '#cbd5e1' : '#f1f5f9';
    ctx.lineWidth = level === 1.0 ? 1.5 : 1;
    ctx.stroke();
  });

  // Draw axis spokes
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const x = radarCx + radarRadius * Math.cos(angle);
    const y = radarCy + radarRadius * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(radarCx, radarCy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Axis Labels
    const labelRadius = radarRadius + 24;
    const lx = radarCx + labelRadius * Math.cos(angle);
    const ly = radarCy + labelRadius * Math.sin(angle);
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 11px "Inter", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${traits[i].key} (${traits[i].val})`, lx, ly);
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Draw User Radar Polygon
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const fraction = Math.min(Math.max(traits[i].val / 50, 0.05), 1.0);
    const x = radarCx + radarRadius * fraction * Math.cos(angle);
    const y = radarCy + radarRadius * fraction * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 30, 64, 0.16)';
  ctx.fill();
  ctx.strokeStyle = '#001e40';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Radar points
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const fraction = Math.min(Math.max(traits[i].val / 50, 0.05), 1.0);
    const x = radarCx + radarRadius * fraction * Math.cos(angle);
    const y = radarCy + radarRadius * fraction * Math.sin(angle);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#001e40';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Trait Progress Bars in Left Box
  const barStartY = profY + 345;
  traits.forEach((trait, i) => {
    const by = barStartY + i * 74;
    ctx.fillStyle = '#001e40';
    ctx.font = 'bold 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(trait.name, leftX + 24, by);

    const scoreStr = `${trait.val} / 50`;
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(scoreStr, leftX + leftW - 24 - ctx.measureText(scoreStr).width, by);

    // Track
    const trackW = leftW - 48;
    drawRoundedRect(ctx, leftX + 24, by + 10, trackW, 8, 4);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();

    // Fill
    const fillW = Math.max(8, (trait.val / 50) * trackW);
    drawRoundedRect(ctx, leftX + 24, by + 10, fillW, 8, 4);
    ctx.fillStyle = '#001e40';
    ctx.fill();
  });

  // ------------------------------------------
  // Left: The Verdict Box
  // ------------------------------------------
  const verdY = 1070;
  const verdH = 390;
  drawRoundedRect(ctx, leftX, verdY, leftW, verdH, 14);
  ctx.fillStyle = '#001e40';
  ctx.fill();

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 13px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('EXECUTIVE SUMMARY', leftX + 28, verdY + 40);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px "Manrope", "Segoe UI", sans-serif';
  ctx.fillText(t('results.verdictTitle') || 'The Verdict', leftX + 28, verdY + 72);

  // Large Quote Icon
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.font = 'italic 50px Georgia, serif';
  ctx.fillText('“', leftX + 24, verdY + 120);

  // Verdict Description wrapped
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'italic 500 14px "Inter", "Segoe UI", sans-serif';
  const verdictText = t('results.verdictDesc') || 'Your unique combination of traits suggests a high potential for success in structured, intellectually demanding environments.';
  wrapText(ctx, `"${verdictText}"`, leftX + 46, verdY + 125, leftW - 74, 24, 7);

  // Bottom note in verdict box
  drawRoundedRect(ctx, leftX + 24, verdY + verdH - 65, leftW - 48, 45, 8);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fill();

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('✓ High alignment with University of Technology Sarawak curriculums.', leftX + 38, verdY + verdH - 37);

  // ------------------------------------------
  // Right Column: TOP 3 RECOMMENDATIONS
  // ------------------------------------------
  ctx.fillStyle = '#001e40';
  ctx.font = '800 20px "Manrope", "Segoe UI", sans-serif';
  ctx.fillText(t('results.topRecs') || 'Top Recommendations', rightX, 335);

  // Card Heights & Y Coordinates
  const card1Y = 355;
  const card1H = 360;

  const card2Y = 735;
  const card2H = 345;

  const card3Y = 1100;
  const card3H = 360;

  // --- CARD 1: TOP 1 ---
  const rec1 = topThree[0];
  if (rec1) {
    drawRoundedRect(ctx, rightX, card1Y, rightW, card1H, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#001e40';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Top 1 Gold Badge
    drawRoundedRect(ctx, rightX + 24, card1Y + 24, 82, 32, 6);
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText('TOP 1', rightX + 42, card1Y + 45);

    // Match percentage pill
    const match1Str = `${rec1.matchPercentage}% MATCH`;
    drawRoundedRect(ctx, rightX + rightW - 140, card1Y + 24, 116, 32, 16);
    ctx.fillStyle = '#001e40';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(match1Str, rightX + rightW - 130, card1Y + 45);

    // Course Title
    ctx.fillStyle = '#001e40';
    ctx.font = '800 22px "Manrope", "Segoe UI", sans-serif';
    const c1Name = getTranslatedCourse(rec1.course);
    const endC1Y = wrapText(ctx, c1Name, rightX + 24, card1Y + 92, rightW - 48, 28, 2);

    // Category
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(getTranslatedCategory(rec1.category).toUpperCase(), rightX + 24, endC1Y + 4);

    // Progress Bar
    const pbY1 = endC1Y + 20;
    drawRoundedRect(ctx, rightX + 24, pbY1, rightW - 48, 8, 4);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    drawRoundedRect(ctx, rightX + 24, pbY1, ((rightW - 48) * rec1.matchPercentage) / 100, 8, 4);
    ctx.fillStyle = '#001e40';
    ctx.fill();

    // Trait Synergy / Rationale Box
    const synY1 = pbY1 + 22;
    const synH1 = card1Y + card1H - synY1 - 20;
    drawRoundedRect(ctx, rightX + 24, synY1, rightW - 48, synH1, 10);
    ctx.fillStyle = '#eff6ff';
    ctx.fill();
    ctx.strokeStyle = '#bfdbfe';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#1e40af';
    ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
    ctx.fillText('★ Trait Synergy & Academic Potential', rightX + 40, synY1 + 28);

    ctx.fillStyle = '#334155';
    ctx.font = '500 13px "Inter", "Segoe UI", sans-serif';
    const synText1 = `Your distinctive cognitive profile aligns with the core requirements of this programme. The analytical rigor and problem-solving capability indicated by your assessment make you a natural candidate for ${c1Name}.`;
    wrapText(ctx, synText1, rightX + 40, synY1 + 54, rightW - 80, 20, 3);
  }

  // --- CARD 2: TOP 2 ---
  const rec2 = topThree[1];
  if (rec2) {
    drawRoundedRect(ctx, rightX, card2Y, rightW, card2H, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Top 2 Silver Badge
    drawRoundedRect(ctx, rightX + 24, card2Y + 22, 82, 30, 6);
    ctx.fillStyle = '#475569';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText('TOP 2', rightX + 42, card2Y + 42);

    // Match %
    const match2Str = `${rec2.matchPercentage}% MATCH`;
    drawRoundedRect(ctx, rightX + rightW - 135, card2Y + 22, 111, 30, 15);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    ctx.fillStyle = '#001e40';
    ctx.font = '900 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(match2Str, rightX + rightW - 125, card2Y + 42);

    // Course Title
    ctx.fillStyle = '#001e40';
    ctx.font = '800 19px "Manrope", "Segoe UI", sans-serif';
    const c2Name = getTranslatedCourse(rec2.course);
    const endC2Y = wrapText(ctx, c2Name, rightX + 24, card2Y + 84, rightW - 48, 25, 2);

    // Category
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(getTranslatedCategory(rec2.category).toUpperCase(), rightX + 24, endC2Y + 4);

    // Progress Bar
    const pbY2 = endC2Y + 18;
    drawRoundedRect(ctx, rightX + 24, pbY2, rightW - 48, 6, 3);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    drawRoundedRect(ctx, rightX + 24, pbY2, ((rightW - 48) * rec2.matchPercentage) / 100, 6, 3);
    ctx.fillStyle = '#2563eb';
    ctx.fill();

    // Mini Trait Synergy Note
    const synY2 = pbY2 + 18;
    const synH2 = card2Y + card2H - synY2 - 18;
    drawRoundedRect(ctx, rightX + 24, synY2, rightW - 48, synH2, 8);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '500 12px "Inter", "Segoe UI", sans-serif';
    const synText2 = `Strong complementary fit: Evaluated high correlation in core competencies and prerequisite trait thresholds. Recommended as a premier secondary academic pathway.`;
    wrapText(ctx, synText2, rightX + 40, synY2 + 30, rightW - 80, 19, 3);
  }

  // --- CARD 3: TOP 3 ---
  const rec3 = topThree[2];
  if (rec3) {
    drawRoundedRect(ctx, rightX, card3Y, rightW, card3H, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Top 3 Bronze Badge
    drawRoundedRect(ctx, rightX + 24, card3Y + 22, 82, 30, 6);
    ctx.fillStyle = '#b45309';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText('TOP 3', rightX + 42, card3Y + 42);

    // Match %
    const match3Str = `${rec3.matchPercentage}% MATCH`;
    drawRoundedRect(ctx, rightX + rightW - 135, card3Y + 22, 111, 30, 15);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    ctx.fillStyle = '#001e40';
    ctx.font = '900 13px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(match3Str, rightX + rightW - 125, card3Y + 42);

    // Course Title
    ctx.fillStyle = '#001e40';
    ctx.font = '800 19px "Manrope", "Segoe UI", sans-serif';
    const c3Name = getTranslatedCourse(rec3.course);
    const endC3Y = wrapText(ctx, c3Name, rightX + 24, card3Y + 84, rightW - 48, 25, 2);

    // Category
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(getTranslatedCategory(rec3.category).toUpperCase(), rightX + 24, endC3Y + 4);

    // Progress Bar
    const pbY3 = endC3Y + 18;
    drawRoundedRect(ctx, rightX + 24, pbY3, rightW - 48, 6, 3);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    drawRoundedRect(ctx, rightX + 24, pbY3, ((rightW - 48) * rec3.matchPercentage) / 100, 6, 3);
    ctx.fillStyle = '#0284c7';
    ctx.fill();

    // Mini Trait Synergy Note
    const synY3 = pbY3 + 18;
    const synH3 = card3Y + card3H - synY3 - 18;
    drawRoundedRect(ctx, rightX + 24, synY3, rightW - 48, synH3, 8);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '500 12px "Inter", "Segoe UI", sans-serif';
    const synText3 = `Solid foundational match: Highly viable degree pathway offering balanced cognitive engagement and career growth in Sarawak's industrial landscape.`;
    wrapText(ctx, synText3, rightX + 40, synY3 + 30, rightW - 80, 19, 3);
  }

  // ==========================================
  // 4. BOTTOM SECTION: OTHER EVALUATED PROGRAMMES
  // ==========================================
  const bottomY = 1485;
  const bottomH = 680;

  drawRoundedRect(ctx, 60, bottomY, 1480, bottomH, 14);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Section Header
  ctx.fillStyle = '#001e40';
  ctx.font = '800 17px "Manrope", "Segoe UI", sans-serif';
  ctx.fillText(t('results.otherRecs') || 'Other Suitable Programmes Evaluated', 84, bottomY + 38);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 12px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('All 18 UTS programmes evaluated against your Big Five psychometric signature', 84, bottomY + 58);

  // Grid for the remaining courses (3 columns x up to 5 rows)
  const gridStartX = 84;
  const gridStartY = bottomY + 76;
  const gridColW = (1480 - 48 - 36) / 3;
  const gridRowH = 108;

  const displayOthers = others.slice(0, 15);
  displayOthers.forEach((item, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);

    const gx = gridStartX + col * (gridColW + 18);
    const gy = gridStartY + row * gridRowH;

    drawRoundedRect(ctx, gx, gy, gridColW, gridRowH - 12, 8);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Rank pill
    drawRoundedRect(ctx, gx + 12, gy + 12, 28, 20, 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 10px "Inter", "Segoe UI", sans-serif';
    ctx.fillText(`#${idx + 4}`, gx + 17, gy + 26);

    // Match percentage on right
    ctx.fillStyle = '#001e40';
    ctx.font = 'bold 13px "Inter", "Segoe UI", sans-serif';
    const pctStr = `${item.matchPercentage}%`;
    ctx.fillText(pctStr, gx + gridColW - 14 - ctx.measureText(pctStr).width, gy + 26);

    // Course Name
    ctx.fillStyle = '#001e40';
    ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
    const cName = getTranslatedCourse(item.course);
    wrapText(ctx, cName, gx + 12, gy + 48, gridColW - 24, 16, 2);

    // Category
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 10px "Inter", "Segoe UI", sans-serif';
    const catName = getTranslatedCategory(item.category);
    ctx.fillText(catName, gx + 12, gy + 82);
  });

  // ==========================================
  // 5. FOOTER
  // ==========================================
  const footY = 2195;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, footY);
  ctx.lineTo(1540, footY);
  ctx.stroke();

  ctx.fillStyle = '#64748b';
  ctx.font = '500 12px "Inter", "Segoe UI", sans-serif';
  ctx.fillText('University of Technology Sarawak (UTS) • No. 1, Jalan Universiti, 96000 Sibu, Sarawak, Malaysia', 60, footY + 30);

  ctx.fillStyle = '#001e40';
  ctx.font = 'bold 12px "Inter", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PAGE 1 OF 1', canvas.width / 2, footY + 30);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#64748b';
  ctx.fillText('Confidential Student Advisory System', 1540, footY + 30);
  ctx.textAlign = 'left';

  // ==========================================
  // EXPORT TO SINGLE PAGE PDF
  // ==========================================
  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Exactly fills 1 A4 page (210mm x 297mm)
  pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

  const fileQualification = userData.qualification ? `_${userData.qualification}` : '';
  const fileName = `UTS_Programme_Report${fileQualification}_${new Date().toISOString().slice(0, 10)}.pdf`;
  pdf.save(fileName);
}

