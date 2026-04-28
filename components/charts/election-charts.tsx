"use client";

import type { ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { ElectionRecord } from "@/types/election";
import { getNationalTotals, summarizeByRegion } from "@/lib/election-utils";
import { formatNumber, formatPercent } from "@/lib/statistics";

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#9333ea", "#ef4444"];

function ChartCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <article className="glass-card rounded-[1.7rem] p-5">
      <div className="mb-4">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm text-base-content/60">{description}</p>
      </div>
      <div className="h-80">{children}</div>
    </article>
  );
}

export function DashboardCharts({ records }: { records: ElectionRecord[] }) {
  const totals = getNationalTotals(records);
  const candidateData = [
    { name: "Candidat A", voix: totals.candidateA, score: totals.scoreA },
    { name: "Candidat B", voix: totals.candidateB, score: totals.scoreB },
    { name: "Candidat C", voix: totals.candidateC, score: totals.scoreC }
  ];
  const regionData = summarizeByRegion(records).map((row) => ({
    region: row.region,
    participation: Number(row.participation.toFixed(1)),
    inscrits: row.inscrits,
    votants: row.votants
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ChartCard title="Scores nationaux par candidat" description="Comparaison du total des voix obtenues par candidat.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={candidateData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => formatNumber(Number(value))} />
            <Bar dataKey="voix" radius={[12, 12, 0, 0]}>
              {candidateData.map((_, index) => <Cell key={index} fill={COLORS[index]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Répartition des suffrages valides" description="Lecture rapide du poids électoral de chaque candidat.">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={candidateData} dataKey="score" nameKey="name" innerRadius={65} outerRadius={105} paddingAngle={4} label={({ name, value }) => `${name}: ${formatPercent(Number(value))}`}>
              {candidateData.map((_, index) => <Cell key={index} fill={COLORS[index]} />)}
            </Pie>
            <Tooltip formatter={(value) => formatPercent(Number(value))} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Participation par région" description="Taux de participation moyen par groupe régional.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={regionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="region" />
            <YAxis domain={[0, 100]} />
            <Tooltip formatter={(value) => formatPercent(Number(value))} />
            <Bar dataKey="participation" fill="#2563eb" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Volume électoral régional" description="Nombre d’inscrits et de votants par région.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={regionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="region" />
            <YAxis />
            <Tooltip formatter={(value) => formatNumber(Number(value))} />
            <Legend />
            <Bar dataKey="inscrits" fill="#94a3b8" radius={[10, 10, 0, 0]} />
            <Bar dataKey="votants" fill="#16a34a" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
