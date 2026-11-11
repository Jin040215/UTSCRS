import { GoogleGenerativeAI } from '@google/generative-ai';
import { PersonalityScores, TargetScores, Trait } from '../types';

const FALLBACK_MESSAGE = "Your unique personality traits align strongly with the core outcomes of this degree programme.";

const TRAIT_FULL_NAMES: Record<Trait, string> = {
  O: 'Openness',
  C: 'Conscientiousness',
  E: 'Extraversion',
  A: 'Agreeableness',
  N: 'Neuroticism'
};

/**
 * Classifies a trait score (10–50 range) into a qualitative level.
 */
function classifyTrait(score: number): string {
  if (score >= 40) return 'Very High';
  if (score >= 30) return 'High';
  if (score >= 20) return 'Moderate';
  return 'Low';
}

/**
 * Builds a dynamic trait summary that highlights notably high or low scores
 * so the model has clear qualitative context to reason from.
 */
function buildTraitSummary(scores: PersonalityScores): string {
  return (Object.entries(scores) as [Trait, number][])
    .map(([trait, score]) => {
      const level = classifyTrait(score);
      return `- ${TRAIT_FULL_NAMES[trait]} (${trait}): ${score}/50 — ${level}`;
    })
    .join('\n');
}

export async function generateCourseRationale(
  courseName: string,
  userScores: PersonalityScores,
  targetScores: TargetScores
): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY is not defined.");
    return FALLBACK_MESSAGE;
  }

  // ── System Persona ──
  const systemInstruction = "You are an expert academic counsellor at University of Technology Sarawak (UTS). Explain precisely why the user's specific Big Five personality scores make them suitable for the recommended degree. Do not use generic filler words.";

  // ── Dynamic Context ──
  const traitSummary = buildTraitSummary(userScores);

  const targetDescription = (Object.entries(targetScores) as [Trait, { min: number; max: number }][])
    .map(([trait, range]) => `- ${TRAIT_FULL_NAMES[trait]} (${trait}): ideal range ${range.min}–${range.max}`)
    .join('\n');

  // ── Few-Shot Example ──
  const fewShotExample = `Example response for a student matched to Bachelor of Civil Engineering (Hons):
"From the Conscientiousness perspective, the result indicates that you are highly goal-oriented, self-disciplined, organised, and effective at carrying out tasks. Furthermore, a low neuroticism score means that you are calm, relaxed, and much more resilient in overcoming challenges. Civil engineering requires a person who is capable of putting off short-term gains in favour of long-term achievements and does not easily succumb to negative emotional reactions when facing adversity."`;

  // ── User Prompt ──
  const userPrompt = `A student has completed the Big Five personality assessment. Their scores are:
${traitSummary}

They have been matched to the UTS degree: "${courseName}".

The course's ideal personality thresholds are:
${targetDescription}

${fewShotExample}

Now write a 2–3 sentence rationale explaining exactly why this student's specific personality traits make them well-suited for "${courseName}". Reference their notably high or low traits by name and connect them to the demands of the programme. Do not mention numerical scores — use qualitative descriptions only. Complete every sentence fully.`;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: systemInstruction,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 400,
        // Disable thinking budget to prevent thinking tokens from exhausting the maxOutputTokens budget
        // @ts-ignore
        thinkingConfig: {
          thinkingBudget: 0,
        },
      },
    });

    const result = await model.generateContent(userPrompt);
    const response = await result.response;
    console.log(response.text());
    const rawOutput = response.text();

    if (rawOutput && rawOutput.trim().length > 0) {
      return rawOutput.trim();
    }

    return FALLBACK_MESSAGE;
  } catch (error) {
    console.error("Error generating AI rationale:", error);
    return FALLBACK_MESSAGE;
  }
}

