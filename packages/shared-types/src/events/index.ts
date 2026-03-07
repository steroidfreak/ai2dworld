export const WORLD_EVENT_TYPES = [
  'stranger_arrives',
  'food_shortage',
  'storm_warning',
  'missing_item',
  'night_disturbance',
  'market_price_change',
  'suspicious_person_report',
  'storage_problem'
] as const;

export type WorldEventType = (typeof WORLD_EVENT_TYPES)[number];

export interface WorldEvent {
  id: string;
  type: WorldEventType;
  title: string;
  details?: string;
  createdAtIso: string;
}
