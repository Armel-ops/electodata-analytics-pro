"use client";

import { useMemo, useState } from "react";
import { Download, RotateCcw, Search, Trash2 } from "lucide-react";
import type { ElectionRecord } from "@/types/election";
import { deriveRecord } from "@/lib/election-utils";
import { formatNumber, formatPercent } from "@/lib/statistics";

interface RecordsTableProps {
  records: ElectionRecord[];
  onDelete: (id: string) => Promise<void>;
  onResetDemo: () => Promise<void>;
}

export function RecordsTable({ records, onDelete, onResetDemo }: RecordsTableProps) {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => records.map(deriveRecord), [records]);
  const filteredRows = rows.filter((record) =>
    [record.region, record.department, record.commune, record.pollingStation, record.zoneType, record.winner]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  function downloadCsv() {
    const header = ["region", "department", "commune", "bureau", "zone", "inscrits", "votants", "participation", "nuls", "candidatA", "candidatB", "candidatC", "gagnant"];
    const csv = [header.join(","), ...rows.map((record) => [
      record.region,
      record.department,
      record.commune,
      record.pollingStation,
      record.zoneType,
      record.registered,
      record.voters,
      record.participationRate.toFixed(2),
      record.nullVotes,
      record.candidateA,
      record.candidateB,
      record.candidateC,
      record.winner
    ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "electodata-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="glass-card rounded-[2rem] p-5">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-black">Données collectées</h2>
          <p className="text-sm text-base-content/60">Recherche, export CSV et suppression par ligne.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="input input-bordered flex items-center gap-2">
            <Search className="h-4 w-4" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher..." className="grow" />
          </label>
          <button className="btn btn-outline" onClick={downloadCsv}><Download className="h-4 w-4" /> CSV</button>
          <button className="btn btn-warning" onClick={onResetDemo}><RotateCcw className="h-4 w-4" /> Démo</button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-base-300">
        <table className="table table-zebra table-pin-rows min-w-[1100px]">
          <thead>
            <tr>
              <th>Localité</th>
              <th>Zone</th>
              <th className="text-right">Inscrits</th>
              <th className="text-right">Votants</th>
              <th className="text-right">Participation</th>
              <th className="text-right">Nuls</th>
              <th className="text-right">A</th>
              <th className="text-right">B</th>
              <th className="text-right">C</th>
              <th>Gagnant</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((record) => (
              <tr key={record.id}>
                <td>
                  <div className="font-bold">{record.commune}</div>
                  <div className="text-xs text-base-content/60">{record.region} / {record.department} / {record.pollingStation}</div>
                </td>
                <td><span className="badge badge-outline">{record.zoneType}</span></td>
                <td className="text-right">{formatNumber(record.registered)}</td>
                <td className="text-right">{formatNumber(record.voters)}</td>
                <td className="text-right font-semibold">{formatPercent(record.participationRate)}</td>
                <td className="text-right">{formatNumber(record.nullVotes)}</td>
                <td className="text-right">{formatNumber(record.candidateA)}</td>
                <td className="text-right">{formatNumber(record.candidateB)}</td>
                <td className="text-right">{formatNumber(record.candidateC)}</td>
                <td><span className="badge badge-primary badge-outline">{record.winner}</span></td>
                <td>
                  <button className="btn btn-error btn-xs" onClick={() => onDelete(record.id)} aria-label="Supprimer">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
