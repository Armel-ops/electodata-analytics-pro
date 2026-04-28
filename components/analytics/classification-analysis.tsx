"use client";

import { useMemo } from "react";
import { CartesianGrid, Legend, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import type { DerivedElectionRecord, ElectionRecord } from "@/types/election";
import { deriveRecords } from "@/lib/election-utils";
import { formatNumber, formatPercent, mean, standardDeviation } from "@/lib/statistics";

type SupervisedLabel = "Favorable A" | "Favorable B" | "Favorable C" | "Zone disputée";

function supervisedLabel(record: DerivedElectionRecord): SupervisedLabel {
  const scores = [record.scoreA, record.scoreB, record.scoreC];
  const max = Math.max(...scores);
  if (record.margin < 6) return "Zone disputée";
  if (max === record.scoreA) return "Favorable A";
  if (max === record.scoreB) return "Favorable B";
  return "Favorable C";
}

function distance(a: number[], b: number[]) {
  return Math.sqrt(a.reduce((acc, value, index) => acc + (value - b[index]) ** 2, 0));
}

function normalizeColumns(matrix: number[][]) {
  if (!matrix.length) return [];
  const columns = matrix[0].map((_, columnIndex) => matrix.map((row) => row[columnIndex]));
  const means = columns.map(mean);
  const sds = columns.map((column) => standardDeviation(column) || 1);
  return matrix.map((row) => row.map((value, index) => (value - means[index]) / sds[index]));
}

function kmeans(records: DerivedElectionRecord[], k = 3, iterations = 12) {
  const features = normalizeColumns(records.map((record) => [
    record.participationRate,
    record.scoreA,
    record.scoreB,
    record.scoreC,
    record.nullRate,
    record.urbanizationRate,
    record.youngRate
  ]));

  if (features.length < k) return records.map((record, index) => ({ record, cluster: index + 1 }));
  let centers = features.slice(0, k);
  let assignments = new Array(features.length).fill(0);

  for (let step = 0; step < iterations; step += 1) {
    assignments = features.map((point) => {
      const distances = centers.map((center) => distance(point, center));
      return distances.indexOf(Math.min(...distances));
    });

    centers = centers.map((center, clusterIndex) => {
      const points = features.filter((_, index) => assignments[index] === clusterIndex);
      if (!points.length) return center;
      return center.map((_, featureIndex) => mean(points.map((point) => point[featureIndex])));
    });
  }

  return records.map((record, index) => ({ record, cluster: assignments[index] + 1 }));
}

export function ClassificationAnalysis({ records }: { records: ElectionRecord[] }) {
  const rows = useMemo(() => deriveRecords(records), [records]);
  const classified = useMemo(() => rows.map((record) => ({ ...record, supervised: supervisedLabel(record) })), [rows]);
  const clusters = useMemo(() => kmeans(rows), [rows]);
  const clusterSummary = [1, 2, 3].map((cluster) => {
    const subset = clusters.filter((item) => item.cluster === cluster).map((item) => item.record);
    return {
      cluster,
      count: subset.length,
      participation: mean(subset.map((record) => record.participationRate)),
      scoreA: mean(subset.map((record) => record.scoreA)),
      scoreB: mean(subset.map((record) => record.scoreB)),
      nullRate: mean(subset.map((record) => record.nullRate))
    };
  });

  const scatter = clusters.map(({ record, cluster }) => ({
    name: record.commune,
    cluster: `Groupe ${cluster}`,
    x: Number(record.participationRate.toFixed(2)),
    y: Number((record.scoreA - record.scoreB).toFixed(2)),
    z: record.validVotes
  }));

  return (
    <div className="grid gap-6">
      <section className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <article className="glass-card rounded-[2rem] p-5">
          <h2 className="text-2xl font-black">Classification supervisée</h2>
          <p className="mt-1 text-sm text-base-content/65">Règles de décision pour catégoriser les zones selon le candidat dominant et la marge.</p>
          <div className="mt-5 grid gap-3">
            {["Favorable A", "Favorable B", "Favorable C", "Zone disputée"].map((label) => {
              const count = classified.filter((record) => record.supervised === label).length;
              return (
                <div key={label} className="flex items-center justify-between rounded-2xl bg-base-200 p-4">
                  <div>
                    <p className="font-bold">{label}</p>
                    <p className="text-xs text-base-content/60">{label === "Zone disputée" ? "marge inférieure à 6 points" : "candidat dominant avec marge suffisante"}</p>
                  </div>
                  <span className="badge badge-primary badge-lg">{count}</span>
                </div>
              );
            })}
          </div>
        </article>

        <article className="glass-card rounded-[2rem] p-5">
          <h2 className="text-2xl font-black">Classification non supervisée : K-Means</h2>
          <p className="mt-1 text-sm text-base-content/65">Les zones sont regroupées automatiquement selon leurs ressemblances électorales.</p>
          <div className="mt-5 h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="Participation" unit="%" />
                <YAxis type="number" dataKey="y" name="Dominance A-B" unit=" pts" />
                <ZAxis type="number" dataKey="z" range={[70, 400]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} formatter={(value) => formatNumber(Number(value), 2)} />
                <Legend />
                {["Groupe 1", "Groupe 2", "Groupe 3"].map((group, index) => (
                  <Scatter key={group} name={group} data={scatter.filter((item) => item.cluster === group)} fill={["#2563eb", "#16a34a", "#f59e0b"][index]} />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="glass-card rounded-[2rem] p-5">
        <h2 className="text-2xl font-black">Résumé des groupes</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-base-300">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Groupe</th>
                <th className="text-right">Zones</th>
                <th className="text-right">Participation moyenne</th>
                <th className="text-right">Score A moyen</th>
                <th className="text-right">Score B moyen</th>
                <th className="text-right">Nuls moyens</th>
                <th>Interprétation</th>
              </tr>
            </thead>
            <tbody>
              {clusterSummary.map((row) => (
                <tr key={row.cluster}>
                  <td className="font-bold">Groupe {row.cluster}</td>
                  <td className="text-right">{row.count}</td>
                  <td className="text-right">{formatPercent(row.participation)}</td>
                  <td className="text-right">{formatPercent(row.scoreA)}</td>
                  <td className="text-right">{formatPercent(row.scoreB)}</td>
                  <td className="text-right">{formatPercent(row.nullRate)}</td>
                  <td className="text-sm text-base-content/70">
                    {row.scoreA > row.scoreB ? "Groupe plutôt favorable au candidat A" : "Groupe plutôt favorable au candidat B ou plus concurrentiel"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="glass-card rounded-[2rem] p-5">
        <h2 className="text-2xl font-black">Détail par zone</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-base-300">
          <table className="table table-zebra min-w-[900px]">
            <thead>
              <tr>
                <th>Zone électorale</th>
                <th>Classification supervisée</th>
                <th>Groupe K-Means</th>
                <th className="text-right">Participation</th>
                <th className="text-right">Score A</th>
                <th className="text-right">Score B</th>
                <th className="text-right">Marge</th>
              </tr>
            </thead>
            <tbody>
              {classified.map((record) => {
                const cluster = clusters.find((item) => item.record.id === record.id)?.cluster ?? 1;
                return (
                  <tr key={record.id}>
                    <td>
                      <div className="font-semibold">{record.commune}</div>
                      <div className="text-xs text-base-content/60">{record.region} / {record.pollingStation}</div>
                    </td>
                    <td><span className="badge badge-outline">{record.supervised}</span></td>
                    <td><span className="badge badge-primary">Groupe {cluster}</span></td>
                    <td className="text-right">{formatPercent(record.participationRate)}</td>
                    <td className="text-right">{formatPercent(record.scoreA)}</td>
                    <td className="text-right">{formatPercent(record.scoreB)}</td>
                    <td className="text-right">{formatPercent(record.margin)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
