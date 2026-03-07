export interface RepositoryContext {
  nowIso(): string;
}

export interface AgentRecord {
  id: string;
  displayName: string;
  role: string;
  homeBuildingId: string;
  workplaceBuildingId?: string;
}

export interface AgentRepository {
  getById(id: string): Promise<AgentRecord | null>;
  list(): Promise<AgentRecord[]>;
  upsert(agent: AgentRecord): Promise<void>;
}

export interface WorldEventRecord {
  id: string;
  type: string;
  title: string;
  details?: string;
  createdAtIso: string;
}

export interface WorldEventRepository {
  append(event: WorldEventRecord): Promise<void>;
  listRecent(limit: number): Promise<WorldEventRecord[]>;
}
