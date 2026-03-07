export type MemoryImportanceScore = 1 | 2 | 3 | 4 | 5;

export interface EpisodicMemory {
  id: string;
  agentId: string;
  summary: string;
  tags: string[];
  importance: MemoryImportanceScore;
  createdAtIso: string;
}

export interface MemorySummary {
  id: string;
  agentId: string;
  summary: string;
  sourceMemoryIds: string[];
  createdAtIso: string;
}

export interface MemoryPruningMetadata {
  totalCount: number;
  droppedCount: number;
  summarizedCount: number;
  lastPrunedAtIso: string;
}
