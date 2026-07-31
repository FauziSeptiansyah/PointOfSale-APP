import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Users,
  Store,
  ChevronRight,
  Sparkles,
  Package,
  CreditCard,
  ArrowUpRight,
  AlertTriangle,
  Star,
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

  violet: "#6D51A1",
  violetSoft: "#F0ECF9",
  violetBorder: "rgba(109,81,161,0.15)",

  red: "#C43B3B",
  redSoft: "#FBEAEA",
  redBorder: "rgba(196,59,59,0.15)",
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

const PERIOD_TABS = ["Hari Ini", "Minggu", "Bulan"];

const TOP_MENU = [
  { rank: 1, name: "Caramel Macchiato", sold: 142, revenue: 4970000 },
  { rank: 2, name: "Matcha Latte", sold: 118, revenue: 3776000 },
  { rank: 3, name: "Egg Toast", sold: 97, revenue: 2716000 },
  { rank: 4, name: "Americano", sold: 88, revenue: 2200000 },
];

const AI_INSIGHTS = [
  {
    id: 1,
    type: "opportunity",
    title: "Potensi Upsell Terdeteksi",
    desc: "78% pelanggan yang beli Americano juga tertarik Croissant. Coba bundle promo.",
    accent: C.blue,
    soft: C.blueSoft,
    border: C.blueBorder,
    icon: Sparkles,
  },
  {
    id: 2,
    type: "warning",
    title: "Stok Kritis — Susu Oat",
    desc: "Tersisa 2.1kg, estimasi habis dalam 1.5 hari berdasarkan tren penjualan.",
    accent: C.amber,
    soft: C.amberSoft,
    border: C.amberBorder,
    icon: AlertTriangle,
  },
  {
    id: 3,
    type: "churn",
    title: "12 Member Berisiko Churn",
    desc: "Tidak ada transaksi >21 hari. Kirim voucher retensi sekarang.",
    accent: C.violet,
    soft: C.violetSoft,
    border: C.violetBorder,
    icon: Users,
  },
];

const OUTLET_STATS = [
  { name: "Outlet Depok", revenue: 8420000, orders: 142, trend: "up" },
  { name: "Outlet Margonda", revenue: 6190000, orders: 108, trend: "up" },
  { name: "Outlet Sawangan", revenue: 3870000, orders: 74, trend: "down" },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function OwnerDashboard() {
  const [activePeriod, setActivePeriod] = useState(0);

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
              Owner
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
                  Dashboard
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: C.textMuted,
                    marginTop: 6,
                    letterSpacing: -0.1,
                  }}
                >
                  Ringkasan performa bisnis lo hari ini.
                </Text>
              </View>

              {/* AI badge */}
              <View
                style={[
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: C.violetSoft,
                    borderRadius: 14,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    borderWidth: 1,
                    borderColor: C.violetBorder,
                  },
                  cardShadow,
                ]}
              >
                <Sparkles size={14} color={C.violet} strokeWidth={2.2} />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: C.violet,
                    letterSpacing: -0.2,
                  }}
                >
                  AI Aktif
                </Text>
              </View>
            </View>

            {/* Period tabs */}
            <View
              style={{
                flexDirection: "row",
                gap: 8,
                marginTop: 20,
              }}
            >
              {PERIOD_TABS.map((tab, i) => {
                const isActive = activePeriod === i;
                return (
                  <Pressable
                    key={i}
                    onPress={() => setActivePeriod(i)}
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
                      {tab}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* ───────────────── PRIMARY STATS ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              flexDirection: "row",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <PrimaryStatCard
              icon={CreditCard}
              label="Total Revenue"
              value="Rp 18,4jt"
              delta="+12.4%"
              deltaUp
              accent={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
            />
            <PrimaryStatCard
              icon={ShoppingCart}
              label="Total Order"
              value="324 Nota"
              delta="+8.1%"
              deltaUp
              accent={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
            />
          </View>

          {/* ───────────────── SECONDARY STATS ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              flexDirection: "row",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <MiniStatCard
              icon={Users}
              label="Member Aktif"
              value="1.2rb"
              accent={C.violet}
              soft={C.violetSoft}
              border={C.violetBorder}
            />
            <MiniStatCard
              icon={Store}
              label="Outlet Aktif"
              value="3 Outlet"
              accent={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
            />
            <MiniStatCard
              icon={Package}
              label="SKU Produk"
              value="48 Item"
              accent={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
            />
          </View>

          {/* ───────────────── AI INSIGHTS ───────────────── */}

          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <SectionLabel title="AI Insights" />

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
              {/* Accent stripe — violet untuk AI */}
              <View
                style={{ height: 3, backgroundColor: C.violet, opacity: 0.5 }}
              />

              <View style={{ paddingHorizontal: 18 }}>
                {AI_INSIGHTS.map((insight, index) => (
                  <InsightItem
                    key={insight.id}
                    item={insight}
                    isLast={index === AI_INSIGHTS.length - 1}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* ───────────────── TOP MENU ───────────────── */}

          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <SectionLabel title="Top Menu" />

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
              {/* Accent stripe — green untuk revenue */}
              <View
                style={{ height: 3, backgroundColor: C.green, opacity: 0.5 }}
              />

              <View style={{ paddingHorizontal: 18 }}>
                {TOP_MENU.map((item, index) => (
                  <TopMenuItem
                    key={item.rank}
                    item={item}
                    isLast={index === TOP_MENU.length - 1}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* ───────────────── OUTLET PERFORMANCE ───────────────── */}

          <View style={{ paddingHorizontal: 20 }}>
            <SectionLabel title="Performa Outlet" />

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
              {/* Accent stripe — blue */}
              <View
                style={{ height: 3, backgroundColor: C.blue, opacity: 0.5 }}
              />

              <View style={{ paddingHorizontal: 18 }}>
                {OUTLET_STATS.map((outlet, index) => (
                  <OutletItem
                    key={outlet.name}
                    outlet={outlet}
                    isLast={index === OUTLET_STATS.length - 1}
                  />
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION LABEL
// ─────────────────────────────────────────────────────────────────────────────

const SectionLabel = ({ title }: { title: string }) => (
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
    {title}
  </Text>
);

// ─────────────────────────────────────────────────────────────────────────────
// PRIMARY STAT CARD
// ─────────────────────────────────────────────────────────────────────────────

const PrimaryStatCard = ({
  icon: Icon,
  label,
  value,
  delta,
  deltaUp,
  accent,
  soft,
  border,
}: any) => (
  <View
    style={[
      {
        flex: 1,
        backgroundColor: C.cardBg,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: C.border,
        padding: 16,
      },
      cardShadow,
    ]}
  >
    <View
      style={{
        width: 50,
        height: 50,
        borderRadius: 16,
        backgroundColor: soft,
        borderWidth: 1,
        borderColor: border,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 14,
      }}
    >
      <Icon size={21} color={accent} strokeWidth={2.1} />
    </View>

    <Text
      style={{
        fontSize: 10,
        fontWeight: "700",
        color: C.textLabel,
        letterSpacing: 1.5,
        textTransform: "uppercase",
        marginBottom: 5,
      }}
    >
      {label}
    </Text>

    <Text
      style={{
        fontSize: 22,
        fontWeight: "800",
        color: C.textPrimary,
        letterSpacing: -0.6,
        marginBottom: 12,
      }}
    >
      {value}
    </Text>

    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        alignSelf: "flex-start",
        backgroundColor: deltaUp ? C.greenSoft : C.redSoft,
        borderRadius: 99,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderWidth: 1,
        borderColor: deltaUp ? C.greenBorder : C.redBorder,
      }}
    >
      {deltaUp
        ? <TrendingUp size={11} color={C.green} strokeWidth={2.5} />
        : <TrendingDown size={11} color={C.red} strokeWidth={2.5} />
      }
      <Text
        style={{
          fontSize: 10,
          fontWeight: "700",
          color: deltaUp ? C.green : C.red,
          letterSpacing: 0.3,
        }}
      >
        {delta}
      </Text>
    </View>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// MINI STAT CARD
// ─────────────────────────────────────────────────────────────────────────────

const MiniStatCard = ({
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
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: soft,
        borderWidth: 1,
        borderColor: border,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
      }}
    >
      <Icon size={16} color={accent} strokeWidth={2.1} />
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
        fontSize: 15,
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
// AI INSIGHT ITEM
// ─────────────────────────────────────────────────────────────────────────────

const InsightItem = ({
  item,
  isLast,
}: {
  item: (typeof AI_INSIGHTS)[0];
  isLast: boolean;
}) => {
  const Icon = item.icon;
  return (
    <Pressable
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: C.border,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          backgroundColor: item.soft,
          borderWidth: 1,
          borderColor: item.border,
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={18} color={item.accent} strokeWidth={2.1} />
      </View>

      <View style={{ flex: 1, marginLeft: 14, marginRight: 10 }}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "700",
            color: C.textPrimary,
            letterSpacing: -0.2,
            marginBottom: 3,
          }}
        >
          {item.title}
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "500",
            color: C.textSecondary,
            letterSpacing: -0.1,
            lineHeight: 17,
          }}
          numberOfLines={2}
        >
          {item.desc}
        </Text>
      </View>

      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 11,
          backgroundColor: C.cardInner,
          borderWidth: 1,
          borderColor: C.border,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ChevronRight size={14} color={C.textMuted} strokeWidth={2.5} />
      </View>
    </Pressable>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// TOP MENU ITEM
// ─────────────────────────────────────────────────────────────────────────────

const TopMenuItem = ({
  item,
  isLast,
}: {
  item: (typeof TOP_MENU)[0];
  isLast: boolean;
}) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 14,
      borderBottomWidth: isLast ? 0 : 1,
      borderBottomColor: C.border,
    }}
  >
    {/* Rank */}
    <View
      style={{
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: item.rank === 1 ? C.amberSoft : C.cardInner,
        borderWidth: 1,
        borderColor: item.rank === 1 ? C.amberBorder : C.border,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {item.rank === 1
        ? <Star size={14} color={C.amber} strokeWidth={2.2} />
        : <Text style={{ fontSize: 12, fontWeight: "800", color: C.textMuted }}>
            {item.rank}
          </Text>
      }
    </View>

    {/* Info */}
    <View style={{ flex: 1, marginLeft: 14 }}>
      <Text
        style={{
          fontSize: 13,
          fontWeight: "700",
          color: C.textPrimary,
          letterSpacing: -0.2,
          marginBottom: 3,
        }}
      >
        {item.name}
      </Text>
      <Text
        style={{
          fontSize: 11,
          fontWeight: "500",
          color: C.textMuted,
        }}
      >
        {item.sold} terjual
      </Text>
    </View>

    {/* Revenue */}
    <View style={{ alignItems: "flex-end" }}>
      <Text
        style={{
          fontSize: 13,
          fontWeight: "800",
          color: C.textPrimary,
          letterSpacing: -0.3,
          marginBottom: 3,
        }}
      >
        Rp {(item.revenue / 1000000).toFixed(1)}jt
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 3,
          backgroundColor: C.greenSoft,
          borderRadius: 99,
          paddingHorizontal: 8,
          paddingVertical: 3,
          borderWidth: 1,
          borderColor: C.greenBorder,
        }}
      >
        <ArrowUpRight size={10} color={C.green} strokeWidth={2.5} />
        <Text style={{ fontSize: 10, fontWeight: "700", color: C.green }}>
          Revenue
        </Text>
      </View>
    </View>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// OUTLET ITEM
// ─────────────────────────────────────────────────────────────────────────────

const OutletItem = ({
  outlet,
  isLast,
}: {
  outlet: (typeof OUTLET_STATS)[0];
  isLast: boolean;
}) => {
  const isUp = outlet.trend === "up";
  return (
    <Pressable
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: C.border,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          backgroundColor: C.blueSoft,
          borderWidth: 1,
          borderColor: C.blueBorder,
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Store size={18} color={C.blue} strokeWidth={2.1} />
      </View>

      <View style={{ flex: 1, marginLeft: 14, marginRight: 10 }}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "700",
            color: C.textPrimary,
            letterSpacing: -0.2,
            marginBottom: 3,
          }}
        >
          {outlet.name}
        </Text>
        <Text style={{ fontSize: 11, fontWeight: "500", color: C.textMuted }}>
          {outlet.orders} order hari ini
        </Text>
      </View>

      <View style={{ alignItems: "flex-end", gap: 6 }}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "800",
            color: C.textPrimary,
            letterSpacing: -0.3,
          }}
        >
          Rp {(outlet.revenue / 1000000).toFixed(1)}jt
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 3,
            backgroundColor: isUp ? C.greenSoft : C.redSoft,
            borderRadius: 99,
            paddingHorizontal: 8,
            paddingVertical: 3,
            borderWidth: 1,
            borderColor: isUp ? C.greenBorder : C.redBorder,
          }}
        >
          {isUp
            ? <TrendingUp size={10} color={C.green} strokeWidth={2.5} />
            : <TrendingDown size={10} color={C.red} strokeWidth={2.5} />
          }
          <Text
            style={{
              fontSize: 10,
              fontWeight: "700",
              color: isUp ? C.green : C.red,
            }}
          >
            {isUp ? "Naik" : "Turun"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};