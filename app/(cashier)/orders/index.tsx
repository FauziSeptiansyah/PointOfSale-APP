import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { useAppDispatch, useAppSelector } from "@/src/lib/redux";
import { resumeHeldOrder } from "@/src/core/store/slices/cart.slice";

import {
  ClipboardList,
  Clock,
  UtensilsCrossed,
  CheckCircle2,
  Timer,
  AlertCircle,
  PauseCircle,
  PlayCircle,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS — same system
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardInner: "#F8F8F8",

  textPrimary: "#1C1C1E",
  textSecondary: "#6B6B6B",
  textMuted: "#ADADAD",
  textLabel: "#B0B0B0",

  border: "rgba(0,0,0,0.07)",

  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  blueBorder: "rgba(47,111,209,0.15)",

  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.15)",

  amber: "#B8720F",
  amberSoft: "#FBF0E0",
  amberBorder: "rgba(184,114,15,0.15)",

  red: "#C43B3B",
  redSoft: "#FBEAEA",
  redBorder: "rgba(196,59,59,0.15)",

  violet: "#6D51A1",
  violetSoft: "#F0ECF9",
  violetBorder: "rgba(109,81,161,0.15)",
};

const cardShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 14,
  elevation: 4,
};

const cardShadowLg = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.09,
  shadowRadius: 22,
  elevation: 7,
};

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

type OrderStatus = "siap_saji" | "memasak" | "antri" | "selesai";

const ORDERS: {
  id: string;
  table: string;
  time: string;
  items: string;
  total: number;
  status: OrderStatus;
  itemCount: number;
}[] = [
  {
    id: "POS-9901",
    table: "Meja 05",
    time: "14:20 WIB",
    items: "2x Espresso, 1x Croissant",
    total: 85000,
    status: "siap_saji",
    itemCount: 3,
  },
  {
    id: "POS-9902",
    table: "Meja 02",
    time: "14:15 WIB",
    items: "1x Caramel Macchiato, 1x Egg Toast",
    total: 63000,
    status: "memasak",
    itemCount: 2,
  },
  {
    id: "POS-9903",
    table: "Takeaway",
    time: "14:10 WIB",
    items: "3x Matcha Latte",
    total: 96000,
    status: "antri",
    itemCount: 3,
  },
  {
    id: "POS-9904",
    table: "Meja 08",
    time: "13:55 WIB",
    items: "1x Americano, 2x Snack Box",
    total: 71000,
    status: "selesai",
    itemCount: 3,
  },
  {
    id: "POS-9905",
    table: "Meja 01",
    time: "13:40 WIB",
    items: "4x Es Teh Susu, 1x Croissant",
    total: 94000,
    status: "selesai",
    itemCount: 5,
  },
];

const FILTER_TABS: { label: string; value: OrderStatus | "semua" }[] = [
  { label: "Semua", value: "semua" },
  { label: "Antri", value: "antri" },
  { label: "Memasak", value: "memasak" },
  { label: "Siap Saji", value: "siap_saji" },
  { label: "Selesai", value: "selesai" },
];

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; accent: string; soft: string; border: string; icon: any }
> = {
  siap_saji: {
    label: "Siap Saji",
    accent: C.green,
    soft: C.greenSoft,
    border: C.greenBorder,
    icon: CheckCircle2,
  },
  memasak: {
    label: "Memasak",
    accent: C.amber,
    soft: C.amberSoft,
    border: C.amberBorder,
    icon: UtensilsCrossed,
  },
  antri: {
    label: "Antri",
    accent: C.blue,
    soft: C.blueSoft,
    border: C.blueBorder,
    icon: Timer,
  },
  selesai: {
    label: "Selesai",
    accent: C.textMuted,
    soft: C.cardInner,
    border: C.border,
    icon: CheckCircle2,
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function OrdersScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const held = useAppSelector((state) => state.cart.held);
  const [activeFilter, setActiveFilter] = useState<OrderStatus | "semua">("semua");

  const filtered =
    activeFilter === "semua"
      ? ORDERS
      : ORDERS.filter((o) => o.status === activeFilter);

  const activeCount = ORDERS.filter(
    (o) => o.status === "memasak" || o.status === "antri"
  ).length;

  // Nomor antrian real berdasarkan urutan order dengan status "antri"
  const queueNumbers = new Map<string, number>();
  ORDERS.filter((o) => o.status === "antri").forEach((o, i) => queueNumbers.set(o.id, i + 1));

  const handleResume = (heldId: string) => {
    dispatch(resumeHeldOrder(heldId));
    router.push("/(cashier)/checkout");
  };

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View style={{ flex: 1, backgroundColor: C.pageBg }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 52 }}
        >

          {/* ───────────────── HEADER ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              paddingTop: 58,
              paddingBottom: 20,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: C.textMuted,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              Kasir
            </Text>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <View style={{ flex: 1, marginRight: 16 }}>
                <Text
                  style={{
                    fontSize: 26,
                    fontWeight: "800",
                    color: C.textPrimary,
                    letterSpacing: -0.6,
                    lineHeight: 30,
                  }}
                >
                  Daftar Pesanan
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: C.textMuted,
                    marginTop: 6,
                    letterSpacing: -0.1,
                  }}
                >
                  {ORDERS.length} pesanan masuk shift ini.
                </Text>
              </View>

              {/* Active badge */}
              {activeCount > 0 && (
                <View
                  style={[
                    {
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                      backgroundColor: C.amberSoft,
                      borderRadius: 14,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      borderWidth: 1,
                      borderColor: C.amberBorder,
                    },
                    cardShadow,
                  ]}
                >
                  <AlertCircle size={14} color={C.amber} strokeWidth={2.2} />
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "700",
                      color: C.amber,
                      letterSpacing: -0.2,
                    }}
                  >
                    {activeCount} Aktif
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* ───────────────── TRANSAKSI DITAHAN (HOLD/RESUME) ───────────────── */}

          {held.length > 0 && (
            <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "700",
                  color: C.textLabel,
                  letterSpacing: 1.8,
                  textTransform: "uppercase",
                  marginBottom: 10,
                  marginLeft: 4,
                }}
              >
                Transaksi Ditahan
              </Text>
              <View style={{ gap: 10 }}>
                {held.map((h) => {
                  const total = h.items.reduce((sum, i) => sum + i.price * i.qty, 0);
                  const qty = h.items.reduce((sum, i) => sum + i.qty, 0);
                  return (
                    <View
                      key={h.id}
                      style={[
                        {
                          flexDirection: "row",
                          alignItems: "center",
                          backgroundColor: C.violetSoft,
                          borderRadius: 16,
                          borderWidth: 1,
                          borderColor: C.violetBorder,
                          padding: 14,
                        },
                        cardShadow,
                      ]}
                    >
                      <PauseCircle size={20} color={C.violet} strokeWidth={2.2} />
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={{ fontSize: 13, fontWeight: "700", color: C.textPrimary }}>
                          {h.label}
                        </Text>
                        <Text style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>
                          {qty} item · Rp {total.toLocaleString("id-ID")}
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => handleResume(h.id)}
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 6,
                          backgroundColor: C.violet,
                          borderRadius: 12,
                          paddingHorizontal: 12,
                          paddingVertical: 8,
                        }}
                      >
                        <PlayCircle size={13} color="#FFFFFF" />
                        <Text style={{ fontSize: 11, fontWeight: "700", color: "#FFFFFF" }}>
                          Lanjutkan
                        </Text>
                      </Pressable>
                    </View>
                  );
                })}
              </View>
            </View>
          )}

          {/* ───────────────── SUMMARY STATS ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              flexDirection: "row",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <SummaryCard
              label="Total Order"
              value={`${ORDERS.length} Nota`}
              accent={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
              icon={ClipboardList}
            />
            <SummaryCard
              label="Memasak"
              value={`${ORDERS.filter((o) => o.status === "memasak").length} Order`}
              accent={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
              icon={UtensilsCrossed}
            />
            <SummaryCard
              label="Siap Saji"
              value={`${ORDERS.filter((o) => o.status === "siap_saji").length} Order`}
              accent={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
              icon={CheckCircle2}
            />
          </View>

          {/* ───────────────── FILTER TABS ───────────────── */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: 16,
              gap: 8,
            }}
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <Pressable
                  key={tab.value}
                  onPress={() => setActiveFilter(tab.value)}
                  style={({ pressed }) => ({
                    paddingHorizontal: 18,
                    paddingVertical: 9,
                    borderRadius: 99,
                    backgroundColor: isActive ? C.blue : C.cardBg,
                    borderWidth: 1,
                    borderColor: isActive ? C.blue : C.border,
                    opacity: pressed ? 0.85 : 1,
                    ...(!isActive ? cardShadow : {}),
                  })}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "700",
                      color: isActive ? "#FFFFFF" : C.textSecondary,
                      letterSpacing: 0.2,
                    }}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* ───────────────── ORDER LIST ───────────────── */}

          <View style={{ paddingHorizontal: 20 }}>
            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: C.textLabel,
                letterSpacing: 1.8,
                textTransform: "uppercase",
                marginBottom: 14,
                marginLeft: 4,
              }}
            >
              {activeFilter === "semua" ? "Semua Pesanan" : FILTER_TABS.find(t => t.value === activeFilter)?.label}
            </Text>

            <View
              style={[
                {
                  backgroundColor: C.cardBg,
                  borderRadius: 22,
                  borderWidth: 1,
                  borderColor: C.border,
                  overflow: "hidden",
                },
                cardShadowLg,
              ]}
            >
              {/* Accent stripe */}
              <View style={{ height: 3, backgroundColor: C.blue, opacity: 0.5 }} />

              <View style={{ paddingHorizontal: 18 }}>
                {filtered.length === 0 ? (
                  <View
                    style={{
                      paddingVertical: 32,
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: C.textMuted,
                      }}
                    >
                      Tidak ada pesanan.
                    </Text>
                  </View>
                ) : (
                  filtered.map((order, index) => (
                    <OrderItem
                      key={order.id}
                      order={order}
                      isLast={index === filtered.length - 1}
                      queueNumber={queueNumbers.get(order.id)}
                    />
                  ))
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUMMARY CARD — mini 3-col
// ─────────────────────────────────────────────────────────────────────────────

const SummaryCard = ({
  icon: Icon,
  label,
  value,
  accent,
  soft,
  border,
}: any) => (
  <View
    style={[
      {
        flex: 1,
        backgroundColor: C.cardBg,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.border,
        padding: 14,
        alignItems: "flex-start",
      },
      cardShadow,
    ]}
  >
    <View
      style={{
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: soft,
        borderWidth: 1,
        borderColor: border,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
      }}
    >
      <Icon size={15} color={accent} strokeWidth={2.2} />
    </View>

    <Text
      style={{
        fontSize: 9,
        fontWeight: "700",
        color: C.textLabel,
        letterSpacing: 1.3,
        textTransform: "uppercase",
        marginBottom: 3,
      }}
    >
      {label}
    </Text>

    <Text
      style={{
        fontSize: 14,
        fontWeight: "800",
        color: C.textPrimary,
        letterSpacing: -0.3,
      }}
    >
      {value}
    </Text>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// ORDER ITEM — mirip ActionItem / LogItem di admin
// ─────────────────────────────────────────────────────────────────────────────

const OrderItem = ({
  order,
  isLast,
  queueNumber,
}: {
  order: (typeof ORDERS)[0];
  isLast: boolean;
  queueNumber?: number;
}) => {
  const cfg = STATUS_CONFIG[order.status];
  const StatusIcon = cfg.icon;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: C.border,
      }}
    >
      {/* Status icon box */}
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          backgroundColor: cfg.soft,
          borderWidth: 1,
          borderColor: cfg.border,
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <StatusIcon size={18} color={cfg.accent} strokeWidth={2.1} />
      </View>

      {/* Main info */}
      <View style={{ flex: 1, marginLeft: 14, marginRight: 10 }}>
        {/* Top row */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 3,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: C.textPrimary,
              letterSpacing: -0.2,
            }}
          >
            {order.id}
          </Text>

          <Text
            style={{
              fontSize: 13,
              fontWeight: "800",
              color: C.textPrimary,
              letterSpacing: -0.3,
            }}
          >
            Rp {order.total.toLocaleString("id-ID")}
          </Text>
        </View>

        {/* Mid row — table + time */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            marginBottom: 6,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: C.textSecondary,
              letterSpacing: -0.1,
            }}
          >
            {order.table}
          </Text>

          <View
            style={{
              width: 3,
              height: 3,
              borderRadius: 99,
              backgroundColor: C.textMuted,
            }}
          />

          <Clock size={11} color={C.textMuted} strokeWidth={2} />

          <Text
            style={{
              fontSize: 11,
              fontWeight: "500",
              color: C.textMuted,
            }}
          >
            {order.time}
          </Text>
        </View>

        {/* Items */}
        <Text
          numberOfLines={1}
          style={{
            fontSize: 11,
            fontWeight: "500",
            color: C.textMuted,
            letterSpacing: -0.1,
          }}
        >
          {order.items}
        </Text>
      </View>

      {/* Status badge + chevron */}
      <View style={{ alignItems: "flex-end", gap: 8 }}>
        <View
          style={{
            backgroundColor: cfg.soft,
            borderRadius: 99,
            paddingHorizontal: 10,
            paddingVertical: 5,
            borderWidth: 1,
            borderColor: cfg.border,
          }}
        >
          <Text
            style={{
              fontSize: 10,
              fontWeight: "700",
              color: cfg.accent,
              letterSpacing: 0.3,
            }}
          >
            {order.status === "antri" && queueNumber ? `Antrian #${queueNumber}` : cfg.label}
          </Text>
        </View>
      </View>
    </View>
  );
};