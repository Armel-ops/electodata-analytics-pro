"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ElectionRecord, ElectionRecordInput } from "@/types/election";
import { sampleElectionRecords } from "@/lib/sample-data";
import { fromDb, supabase, toDb, type ElectionRecordRow } from "@/lib/supabase-client";

const STORAGE_KEY = "electodata_analytics_pro_records";

type StorageMode = "local" | "supabase";

function readLocal(): ElectionRecord[] {
  if (typeof window === "undefined") return sampleElectionRecords;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleElectionRecords));
    return sampleElectionRecords;
  }
  try {
    return JSON.parse(raw) as ElectionRecord[];
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleElectionRecords));
    return sampleElectionRecords;
  }
}

function writeLocal(records: ElectionRecord[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }
}

export function useElectionRecords() {
  const [records, setRecords] = useState<ElectionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mode = useMemo<StorageMode>(() => (supabase ? "supabase" : "local"), []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (!supabase) {
      setRecords(readLocal());
      setLoading(false);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from("election_records")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      setRecords(readLocal());
    } else {
      const rows = (data ?? []) as ElectionRecordRow[];
      setRecords(rows.length ? rows.map(fromDb) : sampleElectionRecords);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addRecord = useCallback(async (input: ElectionRecordInput) => {
    const record: ElectionRecord = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

    if (!supabase) {
      const next = [record, ...readLocal()];
      writeLocal(next);
      setRecords(next);
      return { ok: true };
    }

    const { error: insertError } = await supabase.from("election_records").insert(toDb(record));
    if (insertError) return { ok: false, message: insertError.message };
    await refresh();
    return { ok: true };
  }, [refresh]);

  const deleteRecord = useCallback(async (id: string) => {
    if (!supabase) {
      const next = readLocal().filter((record) => record.id !== id);
      writeLocal(next);
      setRecords(next);
      return;
    }
    await supabase.from("election_records").delete().eq("id", id);
    await refresh();
  }, [refresh]);

  const resetDemo = useCallback(async () => {
    if (!supabase) {
      writeLocal(sampleElectionRecords);
      setRecords(sampleElectionRecords);
      return;
    }
    await supabase.from("election_records").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    await supabase.from("election_records").insert(sampleElectionRecords.map((record) => toDb({ ...record, id: crypto.randomUUID() })));
    await refresh();
  }, [refresh]);

  return { records, loading, error, mode, refresh, addRecord, deleteRecord, resetDemo };
}
