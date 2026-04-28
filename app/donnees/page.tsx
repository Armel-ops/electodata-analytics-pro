"use client";

import { PageHeader } from "@/components/page-header";
import { DataStateBanner } from "@/components/data-state-banner";
import { RecordsTable } from "@/components/tables/records-table";
import { useElectionRecords } from "@/hooks/use-election-records";

export default function DonneesPage() {
  const { records, mode, error, loading, deleteRecord, resetDemo } = useElectionRecords();

  return (
    <div>
      <PageHeader
        badge="Base de données"
        title="Données collectées"
        description="Tableau complet des résultats électoraux collectés. Tu peux rechercher, exporter en CSV, supprimer une ligne et recharger les données de démonstration."
      />
      <DataStateBanner mode={mode} error={error} loading={loading} />
      <RecordsTable records={records} onDelete={deleteRecord} onResetDemo={resetDemo} />
    </div>
  );
}
