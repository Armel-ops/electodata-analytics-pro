"use client";

import { PageHeader } from "@/components/page-header";
import { DataStateBanner } from "@/components/data-state-banner";
import { DescriptiveAnalysis } from "@/components/analytics/descriptive-analysis";
import { useElectionRecords } from "@/hooks/use-election-records";

export default function AnalyseDescriptivePage() {
  const { records, mode, error, loading } = useElectionRecords();

  return (
    <div>
      <PageHeader
        badge="Statistique descriptive"
        title="Analyse descriptive et tableaux de contingence"
        description="Présentation des moyennes, variances, écarts-types, profils régionaux et croisements entre variables qualitatives."
      />
      <DataStateBanner mode={mode} error={error} loading={loading} />
      <DescriptiveAnalysis records={records} />
    </div>
  );
}
