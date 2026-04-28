"use client";

import { useMemo, useState } from "react";
import { CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from "recharts";
import type { ElectionRecord } from "@/types/election";
import { deriveRecords, regressionVariables, relationshipInterpretation, variableOptions, type VariableKey } from "@/lib/election-utils";
import { formatNumber, formatPercent, linearRegression, multipleLinearRegression, standardize } from "@/lib/statistics";

const variableLabel = Object.fromEntries(variableOptions.map((option) => [option.key, option.label])) as Record<VariableKey, string>;

export function RegressionAnalysis({ records }: { records: ElectionRecord[] }) {
  const [xKey, setXKey] = useState<VariableKey>("participation");
  const [yKey, setYKey] = useState<VariableKey>("scoreA");
  const rows = deriveRecords(records);
  const variables = regressionVariables(records);

  const x = variables[xKey];
  const y = variables[yKey];
  const simple = linearRegression(x, y);
  const relation = relationshipInterpretation(x, y);

  const chartData = rows.map((record, index) => ({
    name: record.commune,
    x: Number(x[index]?.toFixed(2) ?? 0),
    y: Number(y[index]?.toFixed(2) ?? 0),
    predicted: Number(simple.predicted[index]?.toFixed(2) ?? 0)
  })).sort((a, b) => a.x - b.x);

  const multiple = useMemo(() => {
    const source = regressionVariables(records);
    const features = [
      standardize(source.participation),
      standardize(source.nullRate),
      standardize(source.youngRate),
      standardize(source.urbanizationRate),
      standardize(source.povertyRate)
    ];
    const matrix = records.map((_, rowIndex) => features.map((column) => column[rowIndex]));
    return multipleLinearRegression(matrix, source.scoreA);
  }, [records]);

  return (
    <div className="grid gap-6">
      <section className="glass-card rounded-[2rem] p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="form-control">
            <span className="label-text font-semibold">Variable explicative X</span>
            <select className="select select-bordered" value={xKey} onChange={(event) => setXKey(event.target.value as VariableKey)}>
              {variableOptions.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
            </select>
          </label>
          <label className="form-control">
            <span className="label-text font-semibold">Variable à expliquer Y</span>
            <select className="select select-bordered" value={yKey} onChange={(event) => setYKey(event.target.value as VariableKey)}>
              {variableOptions.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
            </select>
          </label>
          <div className="rounded-2xl bg-base-200 p-4">
            <p className="text-sm text-base-content/65">Modèle estimé</p>
            <p className="mt-1 font-mono text-sm font-bold">Y = {formatNumber(simple.b0, 3)} + {formatNumber(simple.b1, 3)} × X</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <article className="glass-card rounded-[2rem] p-5">
          <h2 className="text-2xl font-black">Nuage de points et droite de régression</h2>
          <p className="mt-1 text-sm text-base-content/65">Chaque point représente une commune ou un bureau collecté. La droite rouge est l’ajustement linéaire.</p>
          <div className="mt-5 h-[430px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" name={variableLabel[xKey]} type="number" domain={["auto", "auto"]} />
                <YAxis dataKey="y" name={variableLabel[yKey]} type="number" domain={["auto", "auto"]} />
                <Tooltip formatter={(value) => formatNumber(Number(value), 2)} labelFormatter={(value) => `${variableLabel[xKey]} : ${value}`} />
                <Legend />
                <Scatter name="Observations" dataKey="y" fill="#2563eb" />
                <Line name="Droite estimée" dataKey="predicted" stroke="#ef4444" strokeWidth={3} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="glass-card rounded-[2rem] p-5">
          <h2 className="text-2xl font-black">Indicateurs du modèle</h2>
          <div className="mt-5 grid gap-4">
            <div className="rounded-2xl bg-base-200 p-4">
              <p className="text-sm text-base-content/60">Covariance</p>
              <p className="text-2xl font-black">{formatNumber(relation.covariance, 3)}</p>
            </div>
            <div className="rounded-2xl bg-base-200 p-4">
              <p className="text-sm text-base-content/60">Corrélation r</p>
              <p className="text-2xl font-black">{formatNumber(relation.correlation, 3)}</p>
            </div>
            <div className="rounded-2xl bg-base-200 p-4">
              <p className="text-sm text-base-content/60">Coefficient R²</p>
              <p className="text-2xl font-black">{formatPercent(simple.r2 * 100, 1)}</p>
            </div>
            <div className="rounded-2xl bg-primary/10 p-4 text-sm leading-6">
              Relation {relation.direction}, intensité {relation.strength}. La pente b1 vaut <strong>{formatNumber(simple.b1, 3)}</strong> : quand X augmente d’une unité, Y varie en moyenne de cette valeur selon le modèle.
            </div>
          </div>
        </article>
      </section>

      <section className="glass-card rounded-[2rem] p-5">
        <h2 className="text-2xl font-black">Régression linéaire multiple</h2>
        <p className="mt-1 text-sm text-base-content/65">Objectif : expliquer le score du candidat A avec plusieurs variables explicatives standardisées.</p>
        {multiple ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl bg-base-200 p-4">
              <p className="text-sm text-base-content/60">Qualité globale R²</p>
              <p className="text-3xl font-black text-primary">{formatPercent(multiple.r2 * 100)}</p>
              <p className="mt-2 text-xs text-base-content/60">Part de la variation du score A expliquée par le modèle multiple.</p>
            </div>
            <div className="lg:col-span-2 overflow-x-auto rounded-2xl border border-base-300">
              <table className="table">
                <thead>
                  <tr>
                    <th>Paramètre</th>
                    <th className="text-right">Coefficient</th>
                    <th>Lecture</th>
                  </tr>
                </thead>
                <tbody>
                  {["Constante", "Participation", "Bulletins nuls", "Population jeune", "Urbanisation", "Précarité"].map((label, index) => (
                    <tr key={label}>
                      <td className="font-semibold">{label}</td>
                      <td className="text-right">{formatNumber(multiple.coefficients[index], 4)}</td>
                      <td className="text-sm text-base-content/70">{index === 0 ? "niveau moyen du modèle" : "impact moyen lorsque cette variable augmente, les autres restant constantes"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="alert alert-warning mt-5">Pas assez de données pour estimer une régression multiple stable.</div>
        )}
      </section>
    </div>
  );
}
