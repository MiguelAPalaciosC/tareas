export interface Quest {
  id: number;
  title: string;
  category: string;
  description: string;
  icon: string;
  colorClass: string;
  glowClass: string;
  kingdom: string;
  dueDate: string;
  difficulty: number;
  xpReward: number;
  reward: string;
  badges: string[];
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
  progress?: number;
  timeLeft?: string;
  status?: 'pending' | 'in-progress' | 'completed';
  completed?: boolean;
  completedAt?: Date;
  difficultyArray?: boolean[];
}