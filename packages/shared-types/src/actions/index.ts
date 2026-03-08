import type { Position2D } from '../world/index.js';

export const ACTION_TYPES = [
  'think',
  'roam',
  'move_to',
  'speak_to',
  'observe',
  'rest',
  'eat',
  'work',
  'trade_intent',
  'investigate',
  'report_rumor',
  'avoid_agent',
  'socialize',
  'go_home',
  'sleep'
] as const;

export type ActionType = (typeof ACTION_TYPES)[number];

export interface AgentIntentProposal {
  intent: string;
  action: ActionType;
  targetType: 'agent' | 'building' | 'zone' | 'location' | 'none';
  targetId?: string;
  location?: Position2D;
  dialogue?: string;
  emotion: string;
  confidence: number;
  reasoningSummary: string;
}

export type RejectedActionReason =
  | 'invalid_actor'
  | 'invalid_target'
  | 'out_of_range'
  | 'cooldown_active'
  | 'domain_rule_violation';

export interface ValidatedAction {
  actorId: string;
  action: ActionType;
  acceptedAtTick: number;
  payload: AgentIntentProposal;
}

export interface ActionApplicationResult {
  actionId: string;
  applied: boolean;
  reason?: RejectedActionReason;
  emittedEventIds: string[];
}
