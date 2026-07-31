import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

import {
  MapPin,
  ChevronRight,
  Activity,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle,
  XCircle,
  MoreHorizontal,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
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
  borderMid: "rgba(0,0,0,0.10)",

  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  blueBorder: "rgba(47,111,209,0.15)",

  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.15)",

  red: "#C43B3B",
  redSoft: "#FBEAEA",
  redBorder: "rgba(196,59,59,0.15)",

  amber: "#B8720F",
  amberSoft: "#FBF0E0",
  amberBorder: "rgba(184,114,15,0.15)",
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
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

type OutletStatus = "online" | "offline" | "warning";

interface Outlet {
  id: number;
  name: string;
  code: string;
  status: OutletStatus;
  lastSync: string;
  address: string;
  transactions: number;
  revenue: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

const OUTLETS: Outlet[] = [
  {
    id: 1,
    name: "Outlet Sudirman",
    code: "OUT-8829-01",
    status: "online",
    lastSync: "2 menit lalu",
    address: "Jl. Sudirman No. 12, Jakarta Pusat",
    transactions: 142,
    revenue: "Rp 4,2 jt",
  },
  {
    id: 2,
    name: "Outlet Kuningan",
    code: "OUT-8829-02",
    status: "warning",
    lastSync: "18 menit lalu",
    address: "Jl. Kuningan Raya No. 5, Jakarta Selatan",
    transactions: 87,
    revenue: "Rp 2,1 jt",
  },
  {
    id: 3,
    name: "Outlet Gatot Subroto",
    code: "OUT-8829-03",
    status: "offline",
    lastSync: "2 jam lalu",
    address: "Jl. Gatot Subroto No. 88, Jakarta Selatan",
    transactions: 0,
    revenue: "—",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// STATUS CONFIG
// ─────────────────────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  OutletStatus,
  {
    label: string;
    color: string;
    soft: string;
    border: string;
    icon: any;
  }
> = {
  online: {
    label: "Online",
    color: C.green,
    soft: C.greenSoft,
    border: C.greenBorder,
    icon: CheckCircle,
  },

  warning: {
    label: "Warning",
    color: C.amber,
    soft: C.amberSoft,
    border: C.amberBorder,
    icon: AlertTriangle,
  },

  offline: {
    label: "Offline",
    color: C.red,
    soft: C.redSoft,
    border: C.redBorder,
    icon: XCircle,
  },
};

const activeCount = OUTLETS.filter((o) => o.status === "online").length;
const warnCount = OUTLETS.filter((o) => o.status === "warning").length;
const offlineCount = OUTLETS.filter((o) => o.status === "offline").length;

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function OutletsAdmin() {
  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View style={{ flex: 1, backgroundColor: C.pageBg }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 52 }}
        >
          {/* ── HEADER ───────────────────────────────────────────── */}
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
              Infrastructure
            </Text>

            <Text
              style={{
                fontSize: 26,
                fontWeight: "800",
                color: C.textPrimary,
                letterSpacing: -0.6,
                lineHeight: 30,
              }}
            >
              Monitoring Cabang
            </Text>

            <Text
              style={{
                fontSize: 13,
                color: C.textMuted,
                marginTop: 6,
                letterSpacing: -0.1,
              }}
            >
              Monitoring status seluruh outlet realtime.
            </Text>
          </View>

          {/* ── SUMMARY PILLS ───────────────────────────────────── */}
          <View
            style={{
              paddingHorizontal: 20,
              flexDirection: "row",
              gap: 10,
              marginBottom: 20,
            }}
          >
            <SummaryPill
              count={activeCount}
              label="Online"
              color={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
            />

            <SummaryPill
              count={warnCount}
              label="Warning"
              color={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
            />

            <SummaryPill
              count={offlineCount}
              label="Offline"
              color={C.red}
              soft={C.redSoft}
              border={C.redBorder}
            />
          </View>

          {/* ── OUTLET LIST ─────────────────────────────────────── */}
          <View style={{ paddingHorizontal: 20, gap: 12 }}>
            {OUTLETS.map((outlet) => (
              <OutletCard key={outlet.id} outlet={outlet} />
            ))}
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUMMARY PILL
// ─────────────────────────────────────────────────────────────────────────────

const SummaryPill = ({
  count,
  label,
  color,
  soft,
  border,
}: {
  count: number;
  label: string;
  color: string;
  soft: string;
  border: string;
}) => (
  <View
    style={[
      {
        flex: 1,
        backgroundColor: soft,
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: border,
        alignItems: "center",
      },
      cardShadow,
    ]}
  >
    <Text
      style={{
        fontSize: 22,
        fontWeight: "800",
        color: color,
        letterSpacing: -0.5,
        marginBottom: 2,
      }}
    >
      {count}
    </Text>

    <Text
      style={{
        fontSize: 10,
        fontWeight: "700",
        color: color,
        letterSpacing: 0.8,
        opacity: 0.75,
        textTransform: "uppercase",
      }}
    >
      {label}
    </Text>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// OUTLET CARD
// ─────────────────────────────────────────────────────────────────────────────

const OutletCard = ({ outlet }: { outlet: Outlet }) => {
  const status = STATUS_CONFIG[outlet.status];
  const StatusIcon = status.icon;

  const isOnline = outlet.status === "online";
  const isOffline = outlet.status === "offline";

  return (
    <Pressable
      style={({ pressed }) => [
        {
          backgroundColor: C.cardBg,
          borderRadius: 22,
          borderWidth: 1,
          borderColor: C.border,
          overflow: "hidden",
          opacity: pressed ? 0.96 : 1,
        },
        cardShadowLg,
      ]}
    >
      {/* Top strip */}
      <View
        style={{
          height: 3,
          backgroundColor: status.color,
          opacity: 0.5,
        }}
      />

      <View style={{ padding: 18 }}>
        {/* ── ROW 1 ─────────────────────────────────────────── */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          {/* Avatar */}
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 16,
              backgroundColor: C.blueSoft,
              borderWidth: 1,
              borderColor: C.blueBorder,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MapPin size={20} color={C.blue} strokeWidth={2.1} />
          </View>

          {/* Name & code */}
          <View style={{ marginLeft: 13, flex: 1 }}>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: C.textPrimary,
                letterSpacing: -0.2,
                marginBottom: 4,
              }}
              numberOfLines={1}
            >
              {outlet.name}
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Activity size={10} color={C.textMuted} strokeWidth={2} />

              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "500",
                  color: C.textMuted,
                  letterSpacing: 0.1,
                }}
                numberOfLines={1}
              >
                {outlet.code}
              </Text>
            </View>
          </View>

          {/* More */}
          <Pressable
            style={{
              width: 34,
              height: 34,
              borderRadius: 11,
              backgroundColor: C.cardInner,
              borderWidth: 1,
              borderColor: C.border,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MoreHorizontal
              size={15}
              color={C.textSecondary}
              strokeWidth={2}
            />
          </Pressable>
        </View>

        {/* ── BADGES ───────────────────────────────────────── */}
        <View
          style={{
            marginTop: 14,
            flexDirection: "row",
            gap: 8,
          }}
        >
          {/* Status badge */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: status.soft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: status.border,
            }}
          >
            <StatusIcon
              size={11}
              color={status.color}
              strokeWidth={2.2}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: status.color,
                letterSpacing: 0.5,
              }}
            >
              {status.label}
            </Text>
          </View>

          {/* Connectivity */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: isOffline
                ? C.redSoft
                : isOnline
                ? C.greenSoft
                : C.amberSoft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: isOffline
                ? C.redBorder
                : isOnline
                ? C.greenBorder
                : C.amberBorder,
            }}
          >
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 99,
                backgroundColor: isOffline
                  ? C.red
                  : isOnline
                  ? C.green
                  : C.amber,
              }}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: isOffline
                  ? C.red
                  : isOnline
                  ? C.green
                  : C.amber,
                letterSpacing: 0.5,
              }}
            >
              {isOffline
                ? "Disconnected"
                : isOnline
                ? "Realtime"
                : "Delayed"}
            </Text>
          </View>
        </View>

        {/* ── INFO ROW ─────────────────────────────────────── */}
        <View
          style={{
            marginTop: 12,
            flexDirection: "row",
            gap: 10,
          }}
        >
          {/* Transactions */}
          <View
            style={{
              flex: 1,
              backgroundColor: C.cardInner,
              borderRadius: 13,
              paddingVertical: 10,
              paddingHorizontal: 12,
              borderWidth: 1,
              borderColor: C.border,
              flexDirection: "row",
              alignItems: "center",
              gap: 7,
            }}
          >
            <Activity size={12} color={C.textMuted} strokeWidth={2} />

            <View>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "700",
                  color: C.textLabel,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Transactions
              </Text>

              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: C.textSecondary,
                  letterSpacing: -0.1,
                }}
              >
                {outlet.transactions} Hari Ini
              </Text>
            </View>
          </View>

          {/* Revenue */}
          <View
            style={{
              flex: 1,
              backgroundColor: C.cardInner,
              borderRadius: 13,
              paddingVertical: 10,
              paddingHorizontal: 12,
              borderWidth: 1,
              borderColor: C.border,
              flexDirection: "row",
              alignItems: "center",
              gap: 7,
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 99,
                backgroundColor: status.color,
              }}
            />

            <View>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "700",
                  color: C.textLabel,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Revenue
              </Text>

              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: C.textSecondary,
                  letterSpacing: -0.1,
                }}
              >
                {outlet.revenue}
              </Text>
            </View>
          </View>
        </View>

        {/* ── FOOTER ───────────────────────────────────────── */}
        <View
          style={{
            marginTop: 14,
            paddingTop: 14,
            borderTopWidth: 1,
            borderTopColor: C.border,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left */}
          <Text
            style={{
              fontSize: 12,
              color: C.textMuted,
              letterSpacing: -0.1,
              flex: 1,
            }}
            numberOfLines={1}
          >
            {isOffline ? "Offline" : "Sync"} · {outlet.lastSync}
          </Text>

          {/* Detail */}
          <Pressable
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 3,
              backgroundColor: C.blueSoft,
              borderRadius: 99,
              paddingHorizontal: 13,
              paddingVertical: 7,
              borderWidth: 1,
              borderColor: C.blueBorder,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "700",
                color: C.blue,
                letterSpacing: 0.1,
              }}
            >
              Detail
            </Text>

            <ChevronRight
              size={13}
              color={C.blue}
              strokeWidth={2.5}
            />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};