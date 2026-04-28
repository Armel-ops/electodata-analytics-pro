"use client";

import { PageHeader } from "@/components/page-header";
import { DataStateBanner } from "@/components/data-state-banner";
import { RegressionAnalysis } from "@/components/analytics/regression-analysis";
import { useElectionRecords } from "@/hooks/use-election-records";

export default function RegressionPage() {
  const { records, mode, error, loading } = useElectionRecords();

  return (
    <div>
      <PageHeader
        badge="Modélisation"
        title="Régression linéaire simple et multiple"
        description="Étudie la relation entre deux variables électorales, estime une droite de régression et mesure la qualité du modèle avec R²."
      />
      <DataStateBanner mode={mode} error={error} loading={loading} />
      <RegressionAnalysis records={records} />
    </div>
  );
}
