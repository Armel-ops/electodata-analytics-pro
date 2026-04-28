"use client";

import { useState, type FormEvent } from "react";
import { Save, ShieldAlert } from "lucide-react";
import type { ElectionRecordInput, ZoneType } from "@/types/election";
import { validateRecordInput } from "@/lib/election-utils";

const initialForm: ElectionRecordInput = {
  region: "",
  department: "",
  commune: "",
  pollingStation: "",
  zoneType: "Urbaine",
  registered: 0,
  voters: 0,
  nullVotes: 0,
  candidateA: 0,
  candidateB: 0,
  candidateC: 0,
  youngRate: 50,
  urbanizationRate: 50,
  povertyRate: 40
};

interface ElectionRecordFormProps {
  onSubmit: (input: ElectionRecordInput) => Promise<{ ok: boolean; message?: string }>;
}

export function ElectionRecordForm({ onSubmit }: ElectionRecordFormProps) {
  const [form, setForm] = useState<ElectionRecordInput>(initialForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function updateText<K extends keyof ElectionRecordInput>(key: K, value: ElectionRecordInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  type NumericField = "registered" | "voters" | "nullVotes" | "candidateA" | "candidateB" | "candidateC" | "youngRate" | "urbanizationRate" | "povertyRate";

  function updateNumber(key: NumericField, value: string) {
    setForm((current) => ({ ...current, [key]: Number(value) }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(false);
    const validationErrors = validateRecordInput(form);
    if (validationErrors.length) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const result = await onSubmit(form);
    setSubmitting(false);

    if (!result.ok) {
      setErrors([result.message || "Une erreur est survenue pendant l’enregistrement."]);
      return;
    }

    setErrors([]);
    setSuccess(true);
    setForm(initialForm);
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-[2rem] p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">Nouveau bureau de vote</h2>
          <p className="mt-1 text-sm text-base-content/65">Les contrôles évitent les données incohérentes avant l’analyse statistique.</p>
        </div>
        <div className="badge badge-primary badge-outline">Formulaire sécurisé</div>
      </div>

      {errors.length > 0 && (
        <div className="alert alert-error mb-6 items-start">
          <ShieldAlert className="mt-1 h-5 w-5" />
          <div>
            <p className="font-bold">Corrige les erreurs suivantes :</p>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {errors.map((error) => <li key={error}>{error}</li>)}
            </ul>
          </div>
        </div>
      )}

      {success && <div className="alert alert-success mb-6">Donnée enregistrée avec succès.</div>}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <label className="form-control">
          <span className="label-text font-semibold">Région</span>
          <input className="input input-bordered" value={form.region} onChange={(event) => updateText("region", event.target.value)} placeholder="Ex: Centre" />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Département</span>
          <input className="input input-bordered" value={form.department} onChange={(event) => updateText("department", event.target.value)} placeholder="Ex: Mfoundi" />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Commune</span>
          <input className="input input-bordered" value={form.commune} onChange={(event) => updateText("commune", event.target.value)} placeholder="Ex: Yaoundé I" />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Bureau de vote</span>
          <input className="input input-bordered" value={form.pollingStation} onChange={(event) => updateText("pollingStation", event.target.value)} placeholder="Ex: Lycée bilingue" />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Type de zone</span>
          <select className="select select-bordered" value={form.zoneType} onChange={(event) => updateText("zoneType", event.target.value as ZoneType)}>
            <option>Urbaine</option>
            <option>Rurale</option>
            <option>Mixte</option>
          </select>
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Inscrits</span>
          <input className="input input-bordered" type="number" min="0" value={form.registered} onChange={(event) => updateNumber("registered", event.target.value)} />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Votants</span>
          <input className="input input-bordered" type="number" min="0" value={form.voters} onChange={(event) => updateNumber("voters", event.target.value)} />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Bulletins nuls</span>
          <input className="input input-bordered" type="number" min="0" value={form.nullVotes} onChange={(event) => updateNumber("nullVotes", event.target.value)} />
        </label>
      </div>

      <div className="divider">Voix par candidat</div>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="form-control">
          <span className="label-text font-semibold">Voix candidat A</span>
          <input className="input input-bordered" type="number" min="0" value={form.candidateA} onChange={(event) => updateNumber("candidateA", event.target.value)} />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Voix candidat B</span>
          <input className="input input-bordered" type="number" min="0" value={form.candidateB} onChange={(event) => updateNumber("candidateB", event.target.value)} />
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Voix candidat C</span>
          <input className="input input-bordered" type="number" min="0" value={form.candidateC} onChange={(event) => updateNumber("candidateC", event.target.value)} />
        </label>
      </div>

      <div className="divider">Variables explicatives pour la régression multiple</div>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="form-control">
          <span className="label-text font-semibold">Population jeune (%)</span>
          <input className="range range-primary" type="range" min="0" max="100" value={form.youngRate} onChange={(event) => updateNumber("youngRate", event.target.value)} />
          <span className="mt-1 text-sm text-base-content/70">{form.youngRate} %</span>
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Urbanisation (%)</span>
          <input className="range range-secondary" type="range" min="0" max="100" value={form.urbanizationRate} onChange={(event) => updateNumber("urbanizationRate", event.target.value)} />
          <span className="mt-1 text-sm text-base-content/70">{form.urbanizationRate} %</span>
        </label>
        <label className="form-control">
          <span className="label-text font-semibold">Précarité (%)</span>
          <input className="range range-accent" type="range" min="0" max="100" value={form.povertyRate} onChange={(event) => updateNumber("povertyRate", event.target.value)} />
          <span className="mt-1 text-sm text-base-content/70">{form.povertyRate} %</span>
        </label>
      </div>

      <div className="mt-8 flex justify-end">
        <button className="btn btn-primary rounded-full px-8" disabled={submitting}>
          {submitting ? <span className="loading loading-spinner loading-sm" /> : <Save className="h-4 w-4" />}
          Enregistrer la donnée
        </button>
      </div>
    </form>
  );
}
