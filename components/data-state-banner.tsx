"use client";

import { AlertCircle, CheckCircle2, Database, HardDrive } from "lucide-react";

interface DataStateBannerProps {
  mode: "local" | "supabase";
  error?: string | null;
  loading?: boolean;
}

export function DataStateBanner({ mode, error, loading }: DataStateBannerProps) {
  if (loading) {
    return <div className="alert mb-6"><span className="loading loading-spinner loading-sm" /> Chargement des données...</div>;
  }

  if (error) {
    return (
      <div className="alert alert-warning mb-6">
        <AlertCircle className="h-5 w-5" />
        <span>Supabase a retourné une erreur : {error}. La plateforme affiche les données de démonstration locales.</span>
      </div>
    );
  }

  return (
    <div className={`alert mb-6 ${mode === "supabase" ? "alert-success" : "alert-info"}`}>
      {mode === "supabase" ? <Database className="h-5 w-5" /> : <HardDrive className="h-5 w-5" />}
      <span>{mode === "supabase" ? "Base de données Supabase connectée : les données sont stockées en ligne." : "Mode démonstration LocalStorage : configure Supabase pour une vraie collecte en ligne."}</span>
      {mode === "supabase" && <CheckCircle2 className="h-5 w-5" />}
    </div>
  );
}
