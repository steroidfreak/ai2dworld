import type { WorldEventType } from '../events/index.js';

export interface DashboardAgentQueryDto {
  search?: string;
  page: number;
  pageSize: number;
}

export interface EventInjectionDto {
  type: WorldEventType;
  details?: string;
  targetAgentId?: string;
}

export interface SimulationControlDto {
  paused?: boolean;
  speedMultiplier?: number;
}

export interface WsSnapshotPayload<TState = unknown> {
  kind: 'snapshot';
  atTick: number;
  state: TState;
}

export interface WsDeltaPayload<TDelta = unknown> {
  kind: 'delta';
  atTick: number;
  delta: TDelta;
}
