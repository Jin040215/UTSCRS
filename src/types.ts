export type Trait = 'O' | 'C' | 'E' | 'A' | 'N';

export interface Question {
  id: number;
  text: string;
  trait: Trait;
  isPositive: boolean;
}

export interface PersonalityScores {
  O: number;
  C: number;
  E: number;
  A: number;
  N: number;
}

export interface TargetScore {
  min: number;
  max: number;
}

export type TargetScores = Record<Trait, TargetScore>;

export interface Course {
  name: string;
  category: string;
  activeTraits: Trait[];
  targetScores: TargetScores;
}

export interface Recommendation {
  course: string;
  matchPercentage: number;
  category: string;
  activeTraits: Trait[];
  targetScores: TargetScores;
}

export interface UserData {
  age: string;
  qualification: string;
  gender: string;
}
