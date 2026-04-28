"use client";

import { PageHeader } from "@/components/page-header";
import { DataStateBanner } from "@/components/data-state-banner";
import { ClassificationAnalysis } from "@/components/analytics/classification-analysis";
import { useElectionRecords } from "@/hooks/use-election-records";

export default function ClassificationPage() {
  const { records, mode, error, loading } = useElectionRecords();

  return (
    <div>
      <PageHeader
        badge="Apprentissage statistique"
        title="Classification supervisée et non supervisée"
        description="Catégorise les zones électorales et regroupe automatiquement les communes similaires grâce à une approche K-Means."
      />
      <DataStateBanner mode={mode} error={error} loading={loading} />
      <ClassificationAnalysis records={records} />
    </div>
  );
}
