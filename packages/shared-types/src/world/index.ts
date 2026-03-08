export type ZoneId = string;

export type DayPhase = 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night';

export interface Position2D {
  x: number;
  y: number;
}

export interface WorldItem {
  id: string;
  type: string;
  label: string;
}

export interface WorldCell {
  position: Position2D;
  items: WorldItem[];
}

export interface GridWorldConfig {
  width: number;
  height: number;
  cognitionIntervalMinutes: number;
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
  config: GridWorldConfig;
  tick: WorldTick;
  agents: Record<string, Position2D>;
  cells: WorldCell[];
  buildings: BuildingState[];
}

export interface WorldEngineState {
  world: WorldState;
  singleCharacterId: string;
}
