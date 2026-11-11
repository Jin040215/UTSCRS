import { Question, Trait } from '../types';

export const questions: Question[] = [
  // Trait 1: Extraversion (E)
  { id: 1, text: "I am the life of the party.", trait: 'E' as Trait, isPositive: true },
  { id: 6, text: "I don't talk a lot.", trait: 'E' as Trait, isPositive: false },
  { id: 11, text: "I feel comfortable around people.", trait: 'E' as Trait, isPositive: true },
  { id: 16, text: "I keep in the background.", trait: 'E' as Trait, isPositive: false },
  { id: 21, text: "I start conversations.", trait: 'E' as Trait, isPositive: true },
  { id: 26, text: "I have little to say.", trait: 'E' as Trait, isPositive: false },
  { id: 31, text: "I talk to a lot of different people at parties.", trait: 'E' as Trait, isPositive: true },
  { id: 36, text: "I don't like to draw attention to myself.", trait: 'E' as Trait, isPositive: false },
  { id: 41, text: "I don't mind being the center of attention.", trait: 'E' as Trait, isPositive: true },
  { id: 46, text: "I am quiet around strangers.", trait: 'E' as Trait, isPositive: false },

  // Trait 2: Agreeableness (A)
  { id: 2, text: "I feel little concern for others.", trait: 'A' as Trait, isPositive: false },
  { id: 7, text: "I am interested in people.", trait: 'A' as Trait, isPositive: true },
  { id: 12, text: "I insult people.", trait: 'A' as Trait, isPositive: false },
  { id: 17, text: "I sympathize with others' feelings.", trait: 'A' as Trait, isPositive: true },
  { id: 22, text: "I am not interested in other people's problems.", trait: 'A' as Trait, isPositive: false },
  { id: 27, text: "I have a soft heart.", trait: 'A' as Trait, isPositive: true },
  { id: 32, text: "I am not really interested in others.", trait: 'A' as Trait, isPositive: false },
  { id: 37, text: "I take time out for others.", trait: 'A' as Trait, isPositive: true },
  { id: 42, text: "I feel others' emotions.", trait: 'A' as Trait, isPositive: true },
  { id: 47, text: "I make people feel at ease.", trait: 'A' as Trait, isPositive: true },

  // Trait 3: Conscientiousness (C)
  { id: 3, text: "I am always prepared.", trait: 'C' as Trait, isPositive: true },
  { id: 8, text: "I leave my belongings around.", trait: 'C' as Trait, isPositive: false },
  { id: 13, text: "I pay attention to details.", trait: 'C' as Trait, isPositive: true },
  { id: 18, text: "I make a mess of things.", trait: 'C' as Trait, isPositive: false },
  { id: 23, text: "I get chores done right away.", trait: 'C' as Trait, isPositive: true },
  { id: 28, text: "I often forget to put things back in their proper place.", trait: 'C' as Trait, isPositive: false },
  { id: 33, text: "I like order.", trait: 'C' as Trait, isPositive: true },
  { id: 38, text: "I shirk my duties.", trait: 'C' as Trait, isPositive: false },
  { id: 43, text: "I follow a schedule.", trait: 'C' as Trait, isPositive: true },
  { id: 48, text: "I am exacting in my work.", trait: 'C' as Trait, isPositive: true },

  // Trait 4: Emotional Stability / Neuroticism (N)
  { id: 4, text: "I get stressed out easily.", trait: 'N' as Trait, isPositive: false },
  { id: 9, text: "I am relaxed most of the time.", trait: 'N' as Trait, isPositive: true },
  { id: 14, text: "I worry about things.", trait: 'N' as Trait, isPositive: false },
  { id: 19, text: "I seldom feel blue.", trait: 'N' as Trait, isPositive: true },
  { id: 24, text: "I am easily disturbed.", trait: 'N' as Trait, isPositive: false },
  { id: 29, text: "I get upset easily.", trait: 'N' as Trait, isPositive: false },
  { id: 34, text: "I change my mood a lot.", trait: 'N' as Trait, isPositive: false },
  { id: 39, text: "I have frequent mood swings.", trait: 'N' as Trait, isPositive: false },
  { id: 44, text: "I get irritated easily.", trait: 'N' as Trait, isPositive: false },
  { id: 49, text: "I often feel blue.", trait: 'N' as Trait, isPositive: false },

  // Trait 5: Openness to Experience (O)
  { id: 5, text: "I have a rich vocabulary.", trait: 'O' as Trait, isPositive: true },
  { id: 10, text: "I have difficulty understanding abstract ideas.", trait: 'O' as Trait, isPositive: false },
  { id: 15, text: "I have a vivid imagination.", trait: 'O' as Trait, isPositive: true },
  { id: 20, text: "I am not interested in abstract ideas.", trait: 'O' as Trait, isPositive: false },
  { id: 25, text: "I have excellent ideas.", trait: 'O' as Trait, isPositive: true },
  { id: 30, text: "I do not have a good imagination.", trait: 'O' as Trait, isPositive: false },
  { id: 35, text: "I am quick to understand things.", trait: 'O' as Trait, isPositive: true },
  { id: 40, text: "I use difficult words.", trait: 'O' as Trait, isPositive: true },
  { id: 45, text: "I spend time reflecting on things.", trait: 'O' as Trait, isPositive: true },
  { id: 50, text: "I am full of ideas.", trait: 'O' as Trait, isPositive: true },
].sort((a, b) => a.id - b.id);
