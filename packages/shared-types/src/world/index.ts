export type ZoneId = string;

export type DayPhase = 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night';

export interface Position2D {
  x: number;
  y: number;
}

export interface GameTime {
  tick: number;
  day: number;
  minuteOfDay: number;
  phase: DayPhase;
}

export interface BuildingState {
  id: string;
  zoneId: ZoneId;
  isOpen: boolean;
}

export interface WorldTick {
  id: string;
  gameTime: GameTime;
  generatedAtIso: string;
}

export interface WorldState {
  tick: WorldTick;
  agents: Record<string, Position2D>;
  buildings: BuildingState[];
}
