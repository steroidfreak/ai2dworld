export interface RelationshipEdge {
  sourceAgentId: string;
  targetAgentId: string;
  trust: number;
  familiarity: number;
  fear: number;
  affinity: number;
  suspicion: number;
}
