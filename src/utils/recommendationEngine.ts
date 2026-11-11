import { PersonalityScores, Question, Course, Recommendation } from '../types';
import { courses } from '../data/courses';

/**
 * Calculates the Big Five personality scores from the 50-item questionnaire.
 * Applies forward and reverse scoring based on the question's isPositive flag.
 * Extracts Neuroticism via the flip formula: N = 60 - EmotionalStability.
 */
export function calculateScores(answers: Record<number, number>, questions: Question[]): PersonalityScores {
  const scores: PersonalityScores = { O: 0, C: 0, E: 0, A: 0, N: 0 };

  questions.forEach((q) => {
    const answer = answers[q.id] || 3; // Default to neutral if not answered
    let points = answer;

    if (!q.isPositive) {
      points = 6 - answer;
    }

    scores[q.trait] += points;
  });

  // Flip Emotional Stability to Neuroticism
  scores.N = 60 - scores.N;

  return scores;
}

/**
 * Calculates recommendations using the Dynamic Threshold-Based Manhattan Distance algorithm.
 * Only evaluates the traits listed in a course's activeTraits array.
 */
export function getManhattanRecommendations(studentScores: PersonalityScores, coursesData: Course[]): Recommendation[] {
  return coursesData
    .map(course => {
      let totalPenalty = 0;
      const activeTraitsCount = course.activeTraits.length;
      
      course.activeTraits.forEach(trait => {
        const userScore = studentScores[trait];
        const target = course.targetScores[trait];
        if (target) {
          const penalty = Math.max(0, target.min - userScore) + Math.max(0, userScore - target.max);
          totalPenalty += penalty;
        }
      });

      const maxPossiblePenalty = activeTraitsCount * 40;
      let suitabilityPercentage = 0;
      
      if (maxPossiblePenalty > 0) {
        suitabilityPercentage = ((maxPossiblePenalty - totalPenalty) / maxPossiblePenalty) * 100;
      }
      
      return {
        course: course.name,
        category: course.category,
        activeTraits: course.activeTraits,
        targetScores: course.targetScores,
        matchPercentage: Math.round(suitabilityPercentage * 10) / 10
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);
}
