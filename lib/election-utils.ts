import type { CandidateKey, DerivedElectionRecord, ElectionRecord, NationalTotals, Winner } from "@/types/election";
import { correlation, covariance, mean, median, standardDeviation, sum, variance } from "@/lib/statistics";

export const candidateLabels: Record<CandidateKey, string> = {
  candidateA: "Candidat A",
  candidateB: "Candidat B",
  candidateC: "Candidat C"
};

export function safeRate(value: number, total: number): number {
  return total > 0 ? (value / total) * 100 : 0;
}

export function getWinner(record: Pick<ElectionRecord, "candidateA" | "candidateB" | "candidateC">): Winner {
  const scores = [record.candidateA, record.candidateB, record.candidateC];
  const max = Math.max(...scores);
  if (scores.filter((score) => score === max).length > 1) return "Égalité";
  if (record.candidateA === max) return "Candidat A";
  if (record.candidateB === max) return "Candidat B";
  return "Candidat C";
}

export function deriveRecord(record: ElectionRecord): DerivedElectionRecord {
  const validVotes = record.candidateA + record.candidateB + record.candidateC;
  const sortedCandidates = [record.candidateA, record.candidateB, record.candidateC].sort((a, b) => b - a);
  return {
    ...record,
    validVotes,
    participationRate: safeRate(record.voters, record.registered),
    nullRate: safeRate(record.nullVotes, record.voters),
    scoreA: safeRate(record.candidateA, validVotes),
    scoreB: safeRate(record.candidateB, validVotes),
    scoreC: safeRate(record.candidateC, validVotes),
    winner: getWinner(record),
    margin: safeRate(sortedCandidates[0] - sortedCandidates[1], validVotes)
  };
}

export function deriveRecords(records: ElectionRecord[]): DerivedElectionRecord[] {
  return records.map(deriveRecord);
}

export function getNationalTotals(records: ElectionRecord[]): NationalTotals {
  const registered = sum(records.map((record) => record.registered));
  const voters = sum(records.map((record) => record.voters));
  const nullVotes = sum(records.map((record) => record.nullVotes));
  const candidateA = sum(records.map((record) => record.candidateA));
  const candidateB = sum(records.map((record) => record.candidateB));
  const candidateC = sum(records.map((record) => record.candidateC));
  const validVotes = candidateA + candidateB + candidateC;
  const winner = getWinner({ candidateA, candidateB, candidateC });

  return {
    registered,
    voters,
    nullVotes,
    validVotes,
    candidateA,
    candidateB,
    candidateC,
    participationRate: safeRate(voters, registered),
    nullRate: safeRate(nullVotes, voters),
    scoreA: safeRate(candidateA, validVotes),
    scoreB: safeRate(candidateB, validVotes),
    scoreC: safeRate(candidateC, validVotes),
    winner,
    recordCount: records.length
  };
}

export function summarizeByRegion(records: ElectionRecord[]) {
  const groups = new Map<string, ElectionRecord[]>();
  records.forEach((record) => groups.set(record.region, [...(groups.get(record.region) ?? []), record]));

  return Array.from(groups.entries()).map(([region, rows]) => {
    const totals = getNationalTotals(rows);
    return {
      region,
      bureaux: rows.length,
      inscrits: totals.registered,
      votants: totals.voters,
      participation: totals.participationRate,
      candidatA: totals.candidateA,
      candidatB: totals.candidateB,
      candidatC: totals.candidateC,
      gagnant: totals.winner
    };
  }).sort((a, b) => b.votants - a.votants);
}

export function descriptiveStats(records: ElectionRecord[]) {
  const rows = deriveRecords(records);
  const participation = rows.map((record) => record.participationRate);
  const nullRates = rows.map((record) => record.nullRate);
  const scoresA = rows.map((record) => record.scoreA);
  const scoresB = rows.map((record) => record.scoreB);
  const scoresC = rows.map((record) => record.scoreC);

  const build = (values: number[]) => ({
    moyenne: mean(values),
    mediane: median(values),
    variance: variance(values),
    ecartType: standardDeviation(values),
    min: values.length ? Math.min(...values) : 0,
    max: values.length ? Math.max(...values) : 0
  });

  return {
    participation: build(participation),
    bulletinsNuls: build(nullRates),
    scoreA: build(scoresA),
    scoreB: build(scoresB),
    scoreC: build(scoresC)
  };
}

export function contingencyZoneWinner(records: ElectionRecord[]) {
  const zones = ["Urbaine", "Rurale", "Mixte"];
  const winners: Winner[] = ["Candidat A", "Candidat B", "Candidat C", "Égalité"];
  const rows = deriveRecords(records);

  return zones.map((zone) => {
    const line: Record<string, string | number> = { zone };
    winners.forEach((winner) => {
      line[winner] = rows.filter((record) => record.zoneType === zone && record.winner === winner).length;
    });
    line.Total = rows.filter((record) => record.zoneType === zone).length;
    return line;
  });
}

export function regressionVariables(records: ElectionRecord[]) {
  const rows = deriveRecords(records);
  return {
    participation: rows.map((record) => record.participationRate),
    scoreA: rows.map((record) => record.scoreA),
    scoreB: rows.map((record) => record.scoreB),
    scoreC: rows.map((record) => record.scoreC),
    nullRate: rows.map((record) => record.nullRate),
    youngRate: rows.map((record) => record.youngRate),
    urbanizationRate: rows.map((record) => record.urbanizationRate),
    povertyRate: rows.map((record) => record.povertyRate),
    registered: rows.map((record) => record.registered)
  };
}

export const variableOptions = [
  { key: "participation", label: "Taux de participation" },
  { key: "scoreA", label: "Score candidat A" },
  { key: "scoreB", label: "Score candidat B" },
  { key: "scoreC", label: "Score candidat C" },
  { key: "nullRate", label: "Taux de bulletins nuls" },
  { key: "youngRate", label: "Population jeune" },
  { key: "urbanizationRate", label: "Taux d’urbanisation" },
  { key: "povertyRate", label: "Taux de précarité" },
  { key: "registered", label: "Nombre d’inscrits" }
] as const;

export type VariableKey = (typeof variableOptions)[number]["key"];

export function relationshipInterpretation(x: number[], y: number[]) {
  const cov = covariance(x, y);
  const corr = correlation(x, y);
  const direction = corr > 0.2 ? "positive" : corr < -0.2 ? "négative" : "faible ou presque nulle";
  const strength = Math.abs(corr) >= 0.75 ? "forte" : Math.abs(corr) >= 0.45 ? "modérée" : "faible";
  return { covariance: cov, correlation: corr, direction, strength };
}

export function validateRecordInput(input: Omit<ElectionRecord, "id" | "createdAt">): string[] {
  const errors: string[] = [];
  const requiredText = [input.region, input.department, input.commune, input.pollingStation];
  if (requiredText.some((value) => !value.trim())) errors.push("Renseigne la région, le département, la commune et le bureau de vote.");
  const numericFields = [
    input.registered,
    input.voters,
    input.nullVotes,
    input.candidateA,
    input.candidateB,
    input.candidateC,
    input.youngRate,
    input.urbanizationRate,
    input.povertyRate
  ];
  if (numericFields.some((value) => Number.isNaN(value) || value < 0)) errors.push("Les valeurs numériques doivent être positives.");
  if (input.voters > input.registered) errors.push("Le nombre de votants ne doit pas dépasser le nombre d’inscrits.");
  if (input.nullVotes > input.voters) errors.push("Les bulletins nuls ne doivent pas dépasser le nombre de votants.");
  const totalBallots = input.candidateA + input.candidateB + input.candidateC + input.nullVotes;
  if (totalBallots > input.voters) errors.push("Voix des candidats + bulletins nuls ne doit pas dépasser les votants.");
  [input.youngRate, input.urbanizationRate, input.povertyRate].forEach((rate) => {
    if (rate > 100) errors.push("Les taux doivent être compris entre 0 et 100 %.");
  });
  return errors;
}
