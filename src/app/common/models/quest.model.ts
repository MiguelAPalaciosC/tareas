export interface Quest {
  id: number;
  title: string;
  category: string;
  description: string;
  icon: string;
  colorClass: string;
  glowClass: string;
  difficulty: number;
  reward: string;
  badges: string[];
  progress?: number;
  timeLeft?: string;
  completed?: boolean;
  difficultyArray?: boolean[];
}