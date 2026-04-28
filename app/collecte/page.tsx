"use client";

import { DatabaseZap } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { DataStateBanner } from "@/components/data-state-banner";
import { ElectionRecordForm } from "@/components/forms/election-record-form";
import { useElectionRecords } from "@/hooks/use-election-records";

export default function CollectePage() {
  const { addRecord, mode, error, loading } = useElectionRecords();

  return (
    <div>
      <PageHeader
        badge="Collecte"
        title="Collecte des données électorales"
        description="Enregistre les résultats par bureau de vote avec des contrôles de cohérence pour garantir une base exploitable."
        action={<div className="btn btn-primary btn-lg rounded-full"><DatabaseZap className="h-5 w-5" /> Saisie contrôlée</div>}
      />
      <DataStateBanner mode={mode} error={error} loading={loading} />
      <ElectionRecordForm onSubmit={addRecord} />
    </div>
  );
}
