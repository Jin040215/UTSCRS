import { Course, Trait, TargetScores } from '../types';

const defaultTargetScores = (): TargetScores => ({
  O: { min: 25, max: 35 },
  C: { min: 25, max: 35 },
  E: { min: 25, max: 35 },
  A: { min: 25, max: 35 },
  N: { min: 25, max: 35 }
});

export const courses: Course[] = [
  // School of Engineering and Technology
  {
    name: "Bachelor of Civil Engineering (Hons)",
    category: "School of Engineering and Technology",
    activeTraits: ['C', 'N'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, N: { min: 10, max: 20 } }
  },
  {
    name: "Bachelor of Mechanical Engineering (Hons)",
    category: "School of Engineering and Technology",
    activeTraits: ['C', 'E'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, E: { min: 10, max: 20 } }
  },
  {
    name: "Bachelor of Electrical Engineering (Hons)",
    category: "School of Engineering and Technology",
    activeTraits: ['O', 'C'],
    targetScores: { ...defaultTargetScores(), O: { min: 40, max: 50 }, C: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Food Technology (Hons)",
    category: "School of Engineering and Technology",
    activeTraits: ['C', 'A'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, A: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Science in Occupational Safety and Health (Honours)",
    category: "School of Engineering and Technology",
    activeTraits: ['C', 'N'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, N: { min: 10, max: 20 } }
  },
  {
    name: "Bachelor of Marine Engineering Technology (Honours)",
    category: "School of Engineering and Technology",
    activeTraits: ['C'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 } }
  },
  // School of Business and Technology
  {
    name: "Bachelor of Business Administration (Hons)",
    category: "School of Business and Technology",
    activeTraits: ['E', 'A'],
    targetScores: { ...defaultTargetScores(), E: { min: 40, max: 50 }, A: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Accountancy (Honours)",
    category: "School of Business and Technology",
    activeTraits: ['C'],
    targetScores: { ...defaultTargetScores(), C: { min: 45, max: 50 } }
  },
  {
    name: "Bachelor of Business (Hons) in Marketing",
    category: "School of Business and Technology",
    activeTraits: ['O', 'E'],
    targetScores: { ...defaultTargetScores(), O: { min: 40, max: 50 }, E: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Technology Management (Honours)",
    category: "School of Business and Technology",
    activeTraits: ['C', 'E'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, E: { min: 40, max: 50 } }
  },
  // School of Built Environment
  {
    name: "Bachelor of Science in Architecture (Hons)",
    category: "School of Built Environment",
    activeTraits: ['O', 'C'],
    targetScores: { ...defaultTargetScores(), O: { min: 40, max: 50 }, C: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Quantity Surveying (Hons)",
    category: "School of Built Environment",
    activeTraits: ['C'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Arts (Hons) Interior Design",
    category: "School of Built Environment",
    activeTraits: ['O', 'A'],
    targetScores: { ...defaultTargetScores(), O: { min: 40, max: 50 }, A: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Science (Hons) in Property and Construction Management",
    category: "School of Built Environment",
    activeTraits: ['C', 'E'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, E: { min: 40, max: 50 } }
  },
  // School of Computing and Creative Media
  {
    name: "Bachelor of Computer Science (Hons)",
    category: "School of Computing and Creative Media",
    activeTraits: ['C', 'E'],
    targetScores: { ...defaultTargetScores(), C: { min: 40, max: 50 }, E: { min: 10, max: 20 } }
  },
  {
    name: "Bachelor of Arts in Industrial Design (Honours)",
    category: "School of Computing and Creative Media",
    activeTraits: ['O', 'C'],
    targetScores: { ...defaultTargetScores(), O: { min: 40, max: 50 }, C: { min: 40, max: 50 } }
  },
  {
    name: "Bachelor of Arts (Honours) in Creative Digital Media",
    category: "School of Computing and Creative Media",
    activeTraits: ['O', 'A'],
    targetScores: { ...defaultTargetScores(), O: { min: 45, max: 50 }, A: { min: 30, max: 40 } }
  },
  {
    name: "Bachelor of Mobile Game Development (Honours)",
    category: "School of Computing and Creative Media",
    activeTraits: ['O', 'C'],
    targetScores: { ...defaultTargetScores(), O: { min: 40, max: 50 }, C: { min: 40, max: 50 } }
  }
];
