"use client";

import { BarChart3, CheckCircle2, Users, Vote } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { DashboardCharts } from "@/components/charts/election-charts";
import { DataStateBanner } from "@/components/data-state-banner";
import { useElectionRecords } from "@/hooks/use-election-records";
import { getNationalTotals } from "@/lib/election-utils";
import { formatNumber, formatPercent } from "@/lib/statistics";

export default function DashboardPage() {
  const { records, loading, error, mode } = useElectionRecords();
  const totals = getNationalTotals(records);

  return (
    <div>
      <PageHeader
        badge="Vue d’ensemble"
        title="Dashboard électoral"
        description="Suivi global des données collectées : participation, suffrages valides, scores des candidats et répartition régionale."
      />
      <DataStateBanner mode={mode} error={error} loading={loading} />

      <section className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Inscrits" value={formatNumber(totals.registered)} description="Total des électeurs inscrits dans la base." icon={<Users className="h-5 w-5" />} />
        <StatCard title="Votants" value={formatNumber(totals.voters)} description="Total des électeurs ayant voté." icon={<Vote className="h-5 w-5" />} accent="secondary" />
        <StatCard title="Participation" value={formatPercent(totals.participationRate)} description="Rapport votants / inscrits." icon={<BarChart3 className="h-5 w-5" />} accent="info" />
        <StatCard title="Candidat en tête" value={totals.winner} description={`${formatNumber(totals.validVotes)} suffrages valides analysés.`} icon={<CheckCircle2 className="h-5 w-5" />} accent="success" />
      </section>

      <DashboardCharts records={records} />
    </div>
  );
}
