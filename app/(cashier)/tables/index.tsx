import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { useAppDispatch } from "@/src/lib/redux";
import { setTableId } from "@/src/core/store/slices/cart.slice";

// ── Design tokens (sama persis dengan POSScreen) ──────────────────────────────
const C = {
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardInner: "#F8F8F8",
  textPrimary: "#1C1C1E",
  textSecondary: "#6B6B6B",
  textMuted: "#ADADAD",
  border: "rgba(0,0,0,0.07)",
  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.2)",
  red: "#C0392B",
  redSoft: "#FDEEEE",
  redBorder: "rgba(192,57,43,0.2)",
  amber: "#B8720F",
  amberSoft: "#FBF0E0",
  amberBorder: "rgba(184,114,15,0.2)",
};

const cardShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 14,
  elevation: 4,
};

// ── Data ──────────────────────────────────────────────────────────────────────
type TableStatus = "empty" | "occupied" | "reserved";

const TABLES: { id: number; pax: number; status: TableStatus; area: "in" | "out" }[] = [
  { id: 1, pax: 4, status: "empty",    area: "in"  },
  { id: 2, pax: 2, status: "occupied", area: "in"  },
  { id: 3, pax: 4, status: "occupied", area: "in"  },
  { id: 4, pax: 6, status: "empty",    area: "in"  },
  { id: 5, pax: 2, status: "reserved", area: "out" },
  { id: 6, pax: 4, status: "empty",    area: "out" },
  { id: 7, pax: 2, status: "empty",    area: "out" },
  { id: 8, pax: 4, status: "empty",    area: "out" },
];

const STATUS_CONFIG: Record<TableStatus, { bg: string; border: string; text: string; label: string }> = {
  empty:    { bg: C.greenSoft, border: C.greenBorder, text: C.green,  label: "Kosong"    },
  occupied: { bg: C.redSoft,   border: C.redBorder,   text: C.red,    label: "Terisi"    },
  reserved: { bg: C.amberSoft, border: C.amberBorder, text: C.amber,  label: "Reservasi" },
};

// ── Summary Card ──────────────────────────────────────────────────────────────
const SummaryCard = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <View style={[{ flex: 1, backgroundColor: C.cardBg, borderRadius: 16, borderWidth: 1, borderColor: C.border, padding: 12 }, cardShadow]}>
    <Text style={{ fontSize: 10, fontWeight: "700", color, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>
      {label}
    </Text>
    <Text style={{ fontSize: 20, fontWeight: "800", color, letterSpacing: -0.4 }}>
      {value}
    </Text>
  </View>
);

// ── Table Card ────────────────────────────────────────────────────────────────
const TableCard = ({ table, onPress }: { table: (typeof TABLES)[0]; onPress: () => void }) => {
  const cfg = STATUS_CONFIG[table.status];
  const numStr = table.id < 10 ? `0${table.id}` : `${table.id}`;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        width: "47.5%",
        aspectRatio: 1,
        backgroundColor: cfg.bg,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: cfg.border,
        alignItems: "center",
        justifyContent: "center",
        opacity: pressed ? 0.85 : 1,
      })}
    >
      {/* Status dot */}
      <View style={{ position: "absolute", top: 10, right: 10, width: 7, height: 7, borderRadius: 99, backgroundColor: cfg.text }} />

      <Text style={{ fontSize: 22, fontWeight: "800", color: cfg.text, letterSpacing: -0.5, marginBottom: 2 }}>
        {numStr}
      </Text>
      <Text style={{ fontSize: 8, fontWeight: "700", color: cfg.text, opacity: 0.7, letterSpacing: 1.2, textTransform: "uppercase" }}>
        {cfg.label}
      </Text>
      <Text style={{ fontSize: 9, fontWeight: "600", color: C.textMuted, marginTop: 2 }}>
        {table.pax} kursi
      </Text>
    </Pressable>
  );
};

// ── Area Section ──────────────────────────────────────────────────────────────
const AreaSection = ({ title, tables, onSelect }: { title: string; tables: (typeof TABLES); onSelect: (t: (typeof TABLES)[0]) => void }) => (
  <View style={{ marginBottom: 24 }}>
    <Text style={{ fontSize: 11, fontWeight: "700", color: C.textMuted, letterSpacing: 1.8, textTransform: "uppercase", marginBottom: 12 }}>
      {title}
    </Text>
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 11 }}>
      {tables.map((t) => (
        <TableCard key={t.id} table={t} onPress={() => onSelect(t)} />
      ))}
    </View>
  </View>
);

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function TableManagement() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [tables, setTables] = useState(TABLES);

  const countByStatus = (s: TableStatus) => tables.filter((t) => t.status === s).length;

  const handleSelect = (table: (typeof TABLES)[0]) => {
    if (table.status === "occupied") {
      // Meja sudah terisi — lihat pesanan yang sedang berjalan
      router.push("/(cashier)/orders");
      return;
    }

    // Meja kosong/reservasi — mulai pesanan baru untuk meja ini
    setTables((prev) =>
      prev.map((t) => (t.id === table.id ? { ...t, status: "occupied" } : t))
    );
    dispatch(setTableId(`Meja ${table.id}`));
    router.push("/(cashier)/pos");
  };

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, backgroundColor: C.pageBg }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 58, paddingBottom: 40 }}
      >
        {/* Header */}
        <Text style={{ fontSize: 10, fontWeight: "700", color: C.textMuted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
          Kasir
        </Text>
        <Text style={{ fontSize: 26, fontWeight: "800", color: C.textPrimary, letterSpacing: -0.6, lineHeight: 30, marginBottom: 20 }}>
          Denah Meja
        </Text>

        {/* Summary */}
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 20 }}>
          <SummaryCard label="Tersedia"  value={countByStatus("empty")}    color={C.green} />
          <SummaryCard label="Terisi"    value={countByStatus("occupied")} color={C.red}   />
          <SummaryCard label="Reservasi" value={countByStatus("reserved")} color={C.amber} />
          <SummaryCard label="Total"     value={tables.length}             color={C.blue}  />
        </View>

        {/* Grids per area */}
        <AreaSection title="Area Dalam" tables={tables.filter((t) => t.area === "in")}  onSelect={handleSelect} />
        <AreaSection title="Area Luar"  tables={tables.filter((t) => t.area === "out")} onSelect={handleSelect} />
      </ScrollView>
    </AppContainer>
  );
}