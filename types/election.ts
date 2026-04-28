export type ZoneType = "Urbaine" | "Rurale" | "Mixte";
export type CandidateKey = "candidateA" | "candidateB" | "candidateC";
export type Winner = "Candidat A" | "Candidat B" | "Candidat C" | "Égalité";

export interface ElectionRecord {
  id: string;
  region: string;
  department: string;
  commune: string;
  pollingStation: string;
  zoneType: ZoneType;
  registered: number;
  voters: number;
  nullVotes: number;
  candidateA: number;
  candidateB: number;
  candidateC: number;
  youngRate: number;
  urbanizationRate: number;
  povertyRate: number;
  createdAt: string;
}

export type ElectionRecordInput = Omit<ElectionRecord, "id" | "createdAt">;

export interface DerivedElectionRecord extends ElectionRecord {
  validVotes: number;
  participationRate: number;
  nullRate: number;
  scoreA: number;
  scoreB: number;
  scoreC: number;
  winner: Winner;
  margin: number;
}

export interface NationalTotals {
  registered: number;
  voters: number;
  nullVotes: number;
  validVotes: number;
  candidateA: number;
  candidateB: number;
  candidateC: number;
  participationRate: number;
  nullRate: number;
  scoreA: number;
  scoreB: number;
  scoreC: number;
  winner: Winner;
  recordCount: number;
}

export interface RegressionPoint {
  name: string;
  x: number;
  y: number;
  predicted?: number;
}
