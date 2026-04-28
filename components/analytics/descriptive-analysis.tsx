"use client";

import type { ElectionRecord } from "@/types/election";
import { contingencyZoneWinner, descriptiveStats, getNationalTotals, summarizeByRegion } from "@/lib/election-utils";
import { formatNumber, formatPercent } from "@/lib/statistics";

function StatsRow({ label, stats }: { label: string; stats: { moyenne: number; mediane: number; variance: number; ecartType: number; min: number; max: number } }) {
  return (
    <tr>
      <td className="font-semibold">{label}</td>
      <td className="text-right">{formatPercent(stats.moyenne)}</td>
      <td className="text-right">{formatPercent(stats.mediane)}</td>
      <td className="text-right">{formatNumber(stats.variance, 2)}</td>
      <td className="text-right">{formatNumber(stats.ecartType, 2)}</td>
      <td className="text-right">{formatPercent(stats.min)}</td>
      <td className="text-right">{formatPercent(stats.max)}</td>
    </tr>
  );
}

export function DescriptiveAnalysis({ records }: { records: ElectionRecord[] }) {
  const totals = getNationalTotals(records);
  const stats = descriptiveStats(records);
  const regions = summarizeByRegion(records);
  const contingency = contingencyZoneWinner(records);

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-4">
        <div className="stat rounded-[1.5rem] bg-base-100 shadow-soft">
          <div className="stat-title">Total inscrits</div>
          <div className="stat-value text-primary">{formatNumber(totals.registered)}</div>
          <div className="stat-desc">population électorale collectée</div>
        </div>
        <div className="stat rounded-[1.5rem] bg-base-100 shadow-soft">
          <div className="stat-title">Taux de participation</div>
          <div className="stat-value text-secondary">{formatPercent(totals.participationRate)}</div>
          <div className="stat-desc">votants / inscrits</div>
        </div>
        <div className="stat rounded-[1.5rem] bg-base-100 shadow-soft">
          <div className="stat-title">Bulletins nuls</div>
          <div className="stat-value text-accent">{formatPercent(totals.nullRate)}</div>
          <div className="stat-desc">nuls / votants</div>
        </div>
        <div className="stat rounded-[1.5rem] bg-base-100 shadow-soft">
          <div className="stat-title">Candidat en tête</div>
          <div className="stat-value text-success text-2xl">{totals.winner}</div>
          <div className="stat-desc">sur les suffrages valides</div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="glass-card rounded-[2rem] p-5">
          <h2 className="mb-2 text-2xl font-black">Mesures descriptives</h2>
          <p className="mb-5 text-sm text-base-content/65">Moyenne, médiane, variance et écart-type des principales variables électorales.</p>
          <div className="overflow-x-auto rounded-2xl border border-base-300">
            <table className="table min-w-[720px]">
              <thead>
                <tr>
                  <th>Variable</th>
                  <th className="text-right">Moyenne</th>
                  <th className="text-right">Médiane</th>
                  <th className="text-right">Variance</th>
                  <th className="text-right">Écart-type</th>
                  <th className="text-right">Min</th>
                  <th className="text-right">Max</th>
                </tr>
              </thead>
              <tbody>
                <StatsRow label="Participation" stats={stats.participation} />
                <StatsRow label="Bulletins nuls" stats={stats.bulletinsNuls} />
                <StatsRow label="Score candidat A" stats={stats.scoreA} />
                <StatsRow label="Score candidat B" stats={stats.scoreB} />
                <StatsRow label="Score candidat C" stats={stats.scoreC} />
              </tbody>
            </table>
          </div>
        </article>

        <article className="glass-card rounded-[2rem] p-5">
          <h2 className="mb-2 text-2xl font-black">Tableau de contingence</h2>
          <p className="mb-5 text-sm text-base-content/65">Croisement qualitatif entre le type de zone et le candidat majoritaire.</p>
          <div className="overflow-x-auto rounded-2xl border border-base-300">
            <table className="table">
              <thead>
                <tr>
                  <th>Zone</th>
                  <th className="text-right">Candidat A</th>
                  <th className="text-right">Candidat B</th>
                  <th className="text-right">Candidat C</th>
                  <th className="text-right">Égalité</th>
                  <th className="text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {contingency.map((row) => (
                  <tr key={String(row.zone)}>
                    <td className="font-semibold">{row.zone}</td>
                    <td className="text-right">{row["Candidat A"]}</td>
                    <td className="text-right">{row["Candidat B"]}</td>
                    <td className="text-right">{row["Candidat C"]}</td>
                    <td className="text-right">{row["Égalité"]}</td>
                    <td className="text-right font-bold">{row.Total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      <article className="glass-card rounded-[2rem] p-5">
        <h2 className="mb-2 text-2xl font-black">Synthèse régionale</h2>
        <p className="mb-5 text-sm text-base-content/65">Profil marginal des résultats par région : inscrits, votants, participation et gagnant.</p>
        <div className="overflow-x-auto rounded-2xl border border-base-300">
          <table className="table table-zebra min-w-[900px]">
            <thead>
              <tr>
                <th>Région</th>
                <th className="text-right">Bureaux</th>
                <th className="text-right">Inscrits</th>
                <th className="text-right">Votants</th>
                <th className="text-right">Participation</th>
                <th className="text-right">Candidat A</th>
                <th className="text-right">Candidat B</th>
                <th className="text-right">Candidat C</th>
                <th>Gagnant</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region) => (
                <tr key={region.region}>
                  <td className="font-semibold">{region.region}</td>
                  <td className="text-right">{region.bureaux}</td>
                  <td className="text-right">{formatNumber(region.inscrits)}</td>
                  <td className="text-right">{formatNumber(region.votants)}</td>
                  <td className="text-right">{formatPercent(region.participation)}</td>
                  <td className="text-right">{formatNumber(region.candidatA)}</td>
                  <td className="text-right">{formatNumber(region.candidatB)}</td>
                  <td className="text-right">{formatNumber(region.candidatC)}</td>
                  <td><span className="badge badge-outline">{region.gagnant}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}
