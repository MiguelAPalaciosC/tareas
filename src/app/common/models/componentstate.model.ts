import { Quest } from "./quest.model";

export interface ComponentState {
  activeTab: string;
  userXp: number;
  isLoading: boolean;
  processedQuests: Quest[];
}