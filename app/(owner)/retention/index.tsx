import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable, useWindowDimensions } from "react-native";
import { Users, TrendingUp, AlertTriangle, Award, Repeat } from "lucide-react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { Card } from "@/src/shared/components/ui/Card";
import { Badge } from "@/src/shared/components/ui/Badge";
import { HeatmapChart } from "@/src/shared/components/charts/HeatMapChart";

// ─────────────────────────────────────────────────────────────────────────────
// MOCK CUSTOMER DATA — recency (hari sejak transaksi terakhir), frequency
// (jumlah transaksi 90 hari terakhir), monetary (total belanja, Rp)
// ─────────────────────────────────────────────────────────────────────────────

interface Customer {
  name: string;
  recency: number;
  frequency: number;
  monetary: number;
}

const CUSTOMERS: Customer[] = [
  { name: "Alex Chandra", recency: 2, frequency: 14, monetary: 3200000 },
  { name: "Dewi Lestari", recency: 5, frequency: 11, monetary: 2650000 },
  { name: "Budi Santoso", recency: 9, frequency: 7, monetary: 1450000 },
  { name: "Citra Ayu", recency: 12, frequency: 5, monetary: 980000 },
  { name: "Farhan Hakim", recency: 18, frequency: 4, monetary: 720000 },
  { name: "Gita Permata", recency: 25, frequency: 3, monetary: 540000 },
  { name: "Hendra Wijaya", recency: 33, frequency: 2, monetary: 410000 },
  { name: "Indah Sari", recency: 48, frequency: 2, monetary: 380000 },
  { name: "Joko Prasetyo", recency: 55, frequency: 1, monetary: 220000 },
  { name: "Kirana Putri", recency: 70, frequency: 1, monetary: 150000 },
];

type Segment = "Champions" | "Loyal Customers" | "Potential Loyalists" | "At Risk" | "Lost Customers";

function classifyRFM(c: Customer): Segment {
  const r = c.recency <= 7 ? 5 : c.recency <= 14 ? 4 : c.recency <= 30 ? 3 : c.recency <= 60 ? 2 : 1;
  const f = c.frequency >= 10 ? 5 : c.frequency >= 6 ? 4 : c.frequency >= 3 ? 3 : c.frequency >= 1 ? 2 : 1;
  const m = c.monetary >= 2000000 ? 5 : c.monetary >= 1000000 ? 4 : c.monetary >= 500000 ? 3 : c.monetary >= 200000 ? 2 : 1;

  if (r >= 4 && f >= 4 && m >= 4) return "Champions";
  if (f >= 4 && m >= 3) return "Loyal Customers";
  if (r >= 4 && f <= 3) return "Potential Loyalists";
  if (r <= 2 && (f >= 2 || m >= 2)) return "At Risk";
  return "Lost Customers";
}

type Risk = "Low" | "Medium" | "High";

function churnRisk(c: Customer): Risk {
  if (c.recency > 45 || c.frequency <= 1) return "High";
  if (c.recency > 21 || c.frequency <= 3) return "Medium";
  return "Low";
}

function estimateCLV(c: Customer): number {
  const avgOrderValue = c.monetary / c.frequency;
  return Math.round(avgOrderValue * c.frequency * 2);
}

const SEGMENT_COLOR: Record<Segment, string> = {
  Champions: "#2563eb",
  "Loyal Customers": "#059669",
  "Potential Loyalists": "#7c3aed",
  "At Risk": "#d97706",
  "Lost Customers": "#dc2626",
};

const RISK_VARIANT: Record<Risk, "success" | "warning" | "error"> = {
  Low: "success",
  Medium: "warning",
  High: "error",
};

// Heatmap kunjungan — 7 hari x 5 rentang jam, intensitas 0-4 (mock, deterministik)
const VISIT_HEATMAP = [
  [0, 1, 3, 2, 1],
  [0, 1, 2, 3, 1],
  [0, 1, 3, 3, 2],
  [1, 2, 3, 4, 2],
  [1, 2, 4, 4, 3],
  [2, 3, 4, 4, 4],
  [1, 2, 4, 3, 2],
];
const HOUR_LABELS = ["08-11", "11-14", "14-17", "17-20", "20-22"];

const TABS = ["RFM", "Churn", "CLV", "Kunjungan"] as const;

export default function RetentionAnalyticsScreen() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("RFM");
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const cardWidthClass = isTablet ? "w-[49%]" : "w-full";

  const segmented = useMemo(
    () => CUSTOMERS.map((c) => ({ ...c, segment: classifyRFM(c), risk: churnRisk(c), clv: estimateCLV(c) })),
    []
  );

  const segmentCounts = useMemo(() => {
    const counts: Record<Segment, number> = {
      Champions: 0,
      "Loyal Customers": 0,
      "Potential Loyalists": 0,
      "At Risk": 0,
      "Lost Customers": 0,
    };
    segmented.forEach((c) => counts[c.segment]++);
    return counts;
  }, [segmented]);

  const highRiskCustomers = segmented.filter((c) => c.risk === "High");
  const activeThisMonth = CUSTOMERS.filter((c) => c.recency <= 30).length;
  const retentionRate = (activeThisMonth / CUSTOMERS.length) * 100;
  const clvRanking = [...segmented].sort((a, b) => b.clv - a.clv);

  return (
    <AppContainer>
      <ScrollView showsVerticalScrollIndicator={false} className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-1">Retensi Pelanggan</Text>
        <Text className="text-sm text-gray-400 mb-6">
          Analitik RFM, churn prediction, CLV, dan kunjungan pelanggan
        </Text>

        {/* Tabs */}
        <View className="flex-row gap-2 mb-6">
          {TABS.map((t) => {
            const isActive = tab === t;
            return (
              <Pressable
                key={t}
                onPress={() => setTab(t)}
                className={`px-4 py-2 rounded-full border ${
                  isActive ? "bg-blue-600 border-blue-600" : "bg-white border-gray-200"
                }`}
              >
                <Text className={`text-xs font-bold ${isActive ? "text-white" : "text-gray-500"}`}>
                  {t}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* ── RFM SEGMENTATION ── */}
        {tab === "RFM" && (
          <>
            <Card className="mb-4">
              <View className="flex-row items-center gap-2 mb-4">
                <Users size={16} color="#2563eb" />
                <Text className="text-base font-bold text-gray-900">Segmentasi RFM</Text>
              </View>
              {(Object.keys(segmentCounts) as Segment[]).map((seg) => (
                <View key={seg} className="mb-3">
                  <View className="flex-row justify-between mb-1.5">
                    <Text className="text-xs font-semibold text-gray-600">{seg}</Text>
                    <Text className="text-xs font-bold text-gray-900">{segmentCounts[seg]} pelanggan</Text>
                  </View>
                  <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <View
                      className="h-full rounded-full"
                      style={{
                        width: `${(segmentCounts[seg] / CUSTOMERS.length) * 100}%`,
                        backgroundColor: SEGMENT_COLOR[seg],
                      }}
                    />
                  </View>
                </View>
              ))}
            </Card>

            <View className="flex-row flex-wrap justify-between">
              {segmented.map((c) => (
                <View
                  key={c.name}
                  className={`flex-row items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 mb-2 ${cardWidthClass}`}
                >
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-gray-900">{c.name}</Text>
                    <Text className="text-[11px] text-gray-400 mt-0.5">
                      Terakhir belanja {c.recency} hari lalu · {c.frequency}x transaksi
                    </Text>
                  </View>
                  <View
                    className="px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: `${SEGMENT_COLOR[c.segment]}1A` }}
                  >
                    <Text className="text-[10px] font-bold" style={{ color: SEGMENT_COLOR[c.segment] }}>
                      {c.segment}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        {/* ── CHURN PREDICTION ── */}
        {tab === "Churn" && (
          <>
            <Card className="mb-4 bg-red-50 border-red-100">
              <View className="flex-row items-center gap-2">
                <AlertTriangle size={18} color="#dc2626" />
                <Text className="text-sm font-bold text-red-600">
                  {highRiskCustomers.length} pelanggan berisiko tinggi churn
                </Text>
              </View>
              <Text className="text-xs text-red-500 mt-1">
                Tidak ada transaksi &gt;45 hari — rekomendasi: kirim voucher retensi sekarang.
              </Text>
            </Card>

            <View className="flex-row flex-wrap justify-between">
              {segmented
                .slice()
                .sort((a, b) => b.recency - a.recency)
                .map((c) => (
                  <View
                    key={c.name}
                    className={`flex-row items-center justify-between bg-white rounded-2xl border border-gray-100 p-4 mb-2 ${cardWidthClass}`}
                  >
                    <View className="flex-1">
                      <Text className="text-sm font-bold text-gray-900">{c.name}</Text>
                      <Text className="text-[11px] text-gray-400 mt-0.5">
                        Recency {c.recency} hari · Frekuensi {c.frequency}x / 90 hari
                      </Text>
                    </View>
                    <Badge label={c.risk} variant={RISK_VARIANT[c.risk]} />
                  </View>
                ))}
            </View>
          </>
        )}

        {/* ── CLV RANKING ── */}
        {tab === "CLV" && (
          <>
            <Card className="mb-4">
              <View className="flex-row items-center gap-2 mb-1">
                <Award size={16} color="#2563eb" />
                <Text className="text-base font-bold text-gray-900">Customer Lifetime Value</Text>
              </View>
              <Text className="text-xs text-gray-400">
                Estimasi = rata-rata nilai order × frekuensi × proyeksi 2 tahun
              </Text>
            </Card>

            <View className="flex-row flex-wrap justify-between">
              {clvRanking.map((c, idx) => (
                <View
                  key={c.name}
                  className={`flex-row items-center bg-white rounded-2xl border border-gray-100 p-4 mb-2 ${cardWidthClass}`}
                >
                  <View className="w-8 h-8 rounded-full bg-blue-50 items-center justify-center mr-3">
                    <Text className="text-xs font-black text-blue-600">{idx + 1}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-bold text-gray-900">{c.name}</Text>
                    <Text className="text-[11px] text-gray-400 mt-0.5">{c.segment}</Text>
                  </View>
                  <Text className="text-sm font-black text-gray-900">
                    Rp {(c.clv / 1000000).toFixed(1)}jt
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* ── ANALITIK KUNJUNGAN + RETENTION/ENGAGEMENT ── */}
        {tab === "Kunjungan" && (
          <>
            <HeatmapChart title="Jam Kunjungan Tersibuk" data={VISIT_HEATMAP} hourLabels={HOUR_LABELS} />

            <View className="mt-6" />

            <Card>
              <View className="flex-row items-center gap-2 mb-4">
                <Repeat size={16} color="#2563eb" />
                <Text className="text-base font-bold text-gray-900">Retention & Engagement</Text>
              </View>

              <View className="flex-row justify-between mb-3">
                <Text className="text-xs text-gray-500 font-semibold">Tingkat Retensi Bulan Ini</Text>
                <View className="flex-row items-center gap-1">
                  <TrendingUp size={12} color="#059669" />
                  <Text className="text-xs font-black text-emerald-600">
                    {retentionRate.toFixed(0)}%
                  </Text>
                </View>
              </View>
              <View className="h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                <View
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${retentionRate}%` }}
                />
              </View>

              <View className="flex-row justify-between">
                <Text className="text-xs text-gray-500 font-semibold">Skor Kepuasan Pelanggan</Text>
                <Text className="text-xs font-black text-gray-900">4.6 / 5.0</Text>
              </View>
            </Card>
          </>
        )}

        <View className="h-20" />
      </ScrollView>
    </AppContainer>
  );
}
