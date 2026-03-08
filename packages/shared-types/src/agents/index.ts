import type { Position2D } from '../world/index.js';

export type Mood = 'calm' | 'happy' | 'anxious' | 'angry' | 'sad' | 'focused';

export interface NeedLevels {
  hunger: number;
  energy: number;
  social: number;
  safety: number;
}

export interface Task {
  id: string;
  name: string;
  startedAtTick: number;
  expiresAtTick?: number;
}

export type BubbleType = 'thought' | 'speech' | 'feeling';

export interface AgentBubble {
  type: BubbleType;
  text: string;
  createdAtTick: number;
}

export interface AgentProfile {
  id: string;
  displayName: string;
  initialPrompt: string;
  role: string;
  homeBuildingId: string;
  workplaceBuildingId?: string;
}

export interface AgentDynamicState {
  agentId: string;
  position: Position2D;
  mood: Mood;
  needs: NeedLevels;
  currentTask?: Task;
  activeBubble?: AgentBubble;
}

export interface AgentViewModel {
  profile: AgentProfile;
  dynamic: AgentDynamicState;
}
