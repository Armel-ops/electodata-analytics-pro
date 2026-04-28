import { createClient } from "@supabase/supabase-js";
import type { ElectionRecord } from "@/types/election";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;

export type ElectionRecordRow = {
  id: string;
  region: string;
  department: string;
  commune: string;
  polling_station: string;
  zone_type: string;
  registered: number;
  voters: number;
  null_votes: number;
  candidate_a: number;
  candidate_b: number;
  candidate_c: number;
  young_rate: number;
  urbanization_rate: number;
  poverty_rate: number;
  created_at: string;
};

export function fromDb(row: ElectionRecordRow): ElectionRecord {
  return {
    id: row.id,
    region: row.region,
    department: row.department,
    commune: row.commune,
    pollingStation: row.polling_station,
    zoneType: row.zone_type as ElectionRecord["zoneType"],
    registered: Number(row.registered),
    voters: Number(row.voters),
    nullVotes: Number(row.null_votes),
    candidateA: Number(row.candidate_a),
    candidateB: Number(row.candidate_b),
    candidateC: Number(row.candidate_c),
    youngRate: Number(row.young_rate),
    urbanizationRate: Number(row.urbanization_rate),
    povertyRate: Number(row.poverty_rate),
    createdAt: row.created_at
  };
}

export function toDb(record: ElectionRecord) {
  return {
    id: record.id,
    region: record.region,
    department: record.department,
    commune: record.commune,
    polling_station: record.pollingStation,
    zone_type: record.zoneType,
    registered: record.registered,
    voters: record.voters,
    null_votes: record.nullVotes,
    candidate_a: record.candidateA,
    candidate_b: record.candidateB,
    candidate_c: record.candidateC,
    young_rate: record.youngRate,
    urbanization_rate: record.urbanizationRate,
    poverty_rate: record.povertyRate,
    created_at: record.createdAt
  };
}
