export interface SeedResult {
  createdAgents: number;
  createdRelationships: number;
}

export const seedDatabase = async (): Promise<SeedResult> => {
  return {
    createdAgents: 0,
    createdRelationships: 0
  };
};
