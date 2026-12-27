import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const eventLabels = {
  arrival: "加入",
  departure: "退団",
  loan: "期限付き移籍",
  academy: "育成",
  return: "復帰",
};

type TransferEvent = {
  person_slug: string;
  sequence_no: number;
  period_label: string;
  event_type: keyof typeof eventLabels;
  detail: string;
  source_url: string;
  checked_at: string;
};

export const getTransfers = cache(async () => {
  const { data, error } = await createServerSupabaseClient()
    .from("player_transfer_events")
    .select("person_slug, sequence_no, period_label, event_type, detail, source_url, checked_at")
    .eq("visibility", "public")
    .order("person_slug")
    .order("sequence_no")
    .returns<TransferEvent[]>();

  if (error) throw new Error("所属履歴を取得できませんでした");
  return data ?? [];
});
