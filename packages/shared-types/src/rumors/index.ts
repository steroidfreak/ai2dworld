export const RUMOR_CATEGORIES = [
  'theft',
  'shortage',
  'strange_visitor',
  'political_gossip',
  'price_changes',
  'weather_issue'
] as const;

export type RumorCategory = (typeof RUMOR_CATEGORIES)[number];

export interface Rumor {
  id: string;
  category: RumorCategory;
  content: string;
  sourceAgentId?: string;
  confidence: number;
  createdAtIso: string;
}
