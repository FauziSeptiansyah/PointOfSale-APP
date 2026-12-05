import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable } from "react-native";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { LineChart } from "@/src/shared/components/charts/LineChart";
import { PieChart } from "@/src/shared/components/charts/PieChart";
import { BarChart } from "@/src/shared/components/charts/BarChart";

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — tren penjualan per periode
// ─────────────────────────────────────────────────────────────────────────────

const TREND_BY_PERIOD: Record<string, { label: string; value: number }[]> = {
  Harian: [
    { label: "Sen", value: 14 },
    { label: "Sel", value: 16 },
    { label: "Rab", value: 15 },
    { label: "Kam", value: 18 },
    { label: "Jum", value: 21 },
    { label: "Sab", value: 26 },
    { label: "Min", value: 24 },
  ],
  Mingguan: [
    { label: "M1", value: 92 },
    { label: "M2", value: 104 },
    { label: "M3", value: 98 },
    { label: "M4", value: 118 },
  ],
  Bulanan: [
    { label: "Jan", value: 340 },
    { label: "Feb", value: 365 },
    { label: "Mar", value: 352 },
    { label: "Apr", value: 401 },
    { label: "Mei", value: 428 },
    { label: "Jun", value: 456 },
  ],
  Tahunan: [
    { label: "2022", value: 3200 },
    { label: "2023", value: 3950 },
    { label: "2024", value: 4680 },
    { label: "2025", value: 5320 },
  ],
};

// 14 hari terakhir (dalam Rp juta) — dasar perhitungan moving average
const DAILY_SALES_HISTORY = [12, 13, 14, 13, 15, 18, 17, 16, 18, 19, 21, 20, 22, 24];

/** Moving Average forecasting — sesuai formula MA(t) = [X(t-1)+...+X(t-N)] / N */
function forecastMovingAverage(history: number[], window: number, horizon: number) {
  const series = [...history];
  const forecasts: number[] = [];
  for (let h = 0; h < horizon; h++) {
    const lastWindow = series.slice(-window);
    const next = lastWindow.reduce((a, b) => a + b, 0) / lastWindow.length;
    forecasts.push(Number(next.toFixed(1)));
    series.push(next);
  }
  return forecasts;
}

const CATEGORY_SALES = [
  { value: 42, label: "Kopi", color: "#2563eb" },
  { value: 24, label: "Non-Kopi", color: "#60a5fa" },
  { value: 20, label: "Makanan", color: "#93c5fd" },
  { value: 14, label: "Snack", color: "#bfdbfe" },
];

const OUTLET_SALES = [
  { value: 84, label: "Depok", frontColor: "#2563eb" },
  { value: 62, label: "Margonda", frontColor: "#3b82f6" },
  { value: 39, label: "Sawangan", frontColor: "#60a5fa" },
];

const PERIOD_TABS = ["Harian", "Mingguan", "Bulanan", "Tahunan"];

export default function AnalyticsScreen() {
  const [period, setPeriod] = useState("Harian");

  const trend = TREND_BY_PERIOD[period];
  const growth = useMemo(() => {
    const last = trend[trend.length - 1].value;
    const prev = trend[trend.length - 2].value;
    return ((last - prev) / prev) * 100;
  }, [trend]);
  const isGrowthUp = growth >= 0;

  const forecast = useMemo(() => forecastMovingAverage(DAILY_SALES_HISTORY, 3, 7), []);

  const actualSeries = DAILY_SALES_HISTORY.map((v, i) => ({ label: `H${i + 1}`, value: v }));
  const forecastSeries = [
    ...DAILY_SALES_HISTORY.map(() => ({ label: "", value: undefined as unknown as number })).slice(0, -1),
    { label: `H${DAILY_SALES_HISTORY.length}`, value: DAILY_SALES_HISTORY[DAILY_SALES_HISTORY.length - 1] },
    ...forecast.map((v, i) => ({ label: `P${i + 1}`, value: v })),
  ];

  return (
    <AppContainer>
      <ScrollView showsVerticalScrollIndicator={false} className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-1 px-0">Analisa Performa</Text>
        <Text className="text-sm text-gray-400 mb-6">Tren penjualan dan prediksi bisnis</Text>

        {/* Period tabs */}
        <View className="flex-row gap-2 mb-4">
          {PERIOD_TABS.map((tab) => {
            const isActive = period === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setPeriod(tab)}
                className={`px-4 py-2 rounded-full border ${
                  isActive ? "bg-blue-600 border-blue-600" : "bg-white border-gray-200"
                }`}
              >
                <Text className={`text-xs font-bold ${isActive ? "text-white" : "text-gray-500"}`}>
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Growth badge */}
        <View
          className={`self-start flex-row items-center gap-1.5 rounded-full px-3 py-1.5 mb-4 border ${
            isGrowthUp ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
          }`}
        >
          {isGrowthUp ? (
            <TrendingUp size={12} color="#059669" strokeWidth={2.5} />
          ) : (
            <TrendingDown size={12} color="#dc2626" strokeWidth={2.5} />
          )}
          <Text className={`text-xs font-bold ${isGrowthUp ? "text-emerald-600" : "text-red-600"}`}>
            {isGrowthUp ? "+" : ""}
            {growth.toFixed(1)}% dibanding periode sebelumnya
          </Text>
        </View>

        <LineChart title={`Tren Penjualan — ${period}`} data={trend} />

        <View className="mt-6" />

        {/* Prediksi Penjualan — Moving Average */}
        <View className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50">
          <View className="flex-row items-center gap-2 mb-1">
            <Sparkles size={16} color="#2563eb" />
            <Text className="text-gray-900 font-bold text-lg">Prediksi Penjualan</Text>
          </View>
          <Text className="text-xs text-gray-400 mb-4">
            Proyeksi 7 hari ke depan menggunakan Moving Average (N=3) dari data 14 hari terakhir
          </Text>
          <LineChart data={actualSeries} data2={forecastSeries} width={280} />
          <View className="flex-row items-center gap-4 mt-4">
            <View className="flex-row items-center gap-1.5">
              <View className="w-3 h-0.5 bg-blue-600" />
              <Text className="text-[10px] text-gray-500 font-semibold">Aktual</Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <View className="w-3 h-0.5 bg-amber-600" />
              <Text className="text-[10px] text-gray-500 font-semibold">Prediksi</Text>
            </View>
            <Text className="text-[10px] text-gray-400">
              Confidence interval ±{(DAILY_SALES_HISTORY.reduce((a, b) => a + b, 0) / DAILY_SALES_HISTORY.length / 8).toFixed(1)} jt
            </Text>
          </View>
        </View>

        <View className="mt-6" />
        <PieChart title="Kategori Terlaris" data={CATEGORY_SALES} />
        <View className="mt-6" />
        <BarChart title="Penjualan Per Cabang (Rp jt)" data={OUTLET_SALES} />

        <View className="h-20" />
      </ScrollView>
    </AppContainer>
  );
}
