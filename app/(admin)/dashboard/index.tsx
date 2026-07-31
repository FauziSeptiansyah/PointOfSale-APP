import React from "react";
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StatusBar,
} from "react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { AreaChart } from "@/src/shared/components/charts/AreaChart";

import {
  Users,
  Store,
  ShieldAlert,
  TrendingUp,
  Activity,
  Bell,
  Settings,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Info,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

type LogLevel = "error" | "success" | "info";

interface LogEntry {
  id: number;
  level: LogLevel;
  timestamp: string;
  message: string;
  actor: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

const LOG_DATA: LogEntry[] = [
  {
    id: 1,
    level: "error",
    timestamp: "12 Mei 2026 • 14:20",
    message: "updated role permissions.",
    actor: "Admin_01",
  },
  {
    id: 2,
    level: "success",
    timestamp: "12 Mei 2026 • 13:45",
    message: "deployed new outlet configuration.",
    actor: "Admin_02",
  },
  {
    id: 3,
    level: "info",
    timestamp: "12 Mei 2026 • 11:30",
    message: "reviewed system health report.",
    actor: "Admin_01",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  // Base
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardInner: "#F8F8F8",

  // Typography
  textPrimary: "#1C1C1E",
  textSecondary: "#6B6B6B",
  textMuted: "#ADADAD",
  textLabel: "#B0B0B0",

  // Borders
  border: "rgba(0,0,0,0.07)",

  // Blue
  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  blueBorder: "rgba(47,111,209,0.15)",

  // Green
  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.15)",

  // Amber
  amber: "#B8720F",
  amberSoft: "#FBF0E0",
  amberBorder: "rgba(184,114,15,0.15)",

  // Violet
  violet: "#6D51A1",
  violetSoft: "#F0ECF9",
  violetBorder: "rgba(109,81,161,0.15)",

  // Red
  red: "#C43B3B",
  redSoft: "#FBEAEA",
  redBorder: "rgba(196,59,59,0.15)",
};

// ─────────────────────────────────────────────────────────────────────────────
// SHADOWS
// ─────────────────────────────────────────────────────────────────────────────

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
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View
        style={{
          flex: 1,
          backgroundColor: C.pageBg,
        }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 52,
          }}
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
              Control Center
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
                  Dashboard Admin
                </Text>

                <Text
                  style={{
                    fontSize: 13,
                    color: C.textMuted,
                    marginTop: 6,
                    letterSpacing: -0.1,
                  }}
                >
                  Monitoring realtime seluruh sistem dan aktivitas admin.
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                }}
              >
                {/* Bell */}

                <Pressable
                  style={({ pressed }) => [
                    {
                      width: 44,
                      height: 44,

                      borderRadius: 14,

                      backgroundColor: C.cardBg,

                      borderWidth: 1,
                      borderColor: C.border,

                      alignItems: "center",
                      justifyContent: "center",

                      opacity: pressed ? 0.9 : 1,
                    },
                    cardShadow,
                  ]}
                >
                  <Bell
                    size={18}
                    color={C.textSecondary}
                    strokeWidth={2}
                  />

                  <View
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,

                      width: 7,
                      height: 7,

                      borderRadius: 99,

                      backgroundColor: C.red,

                      borderWidth: 1.5,
                      borderColor: "#FFFFFF",
                    }}
                  />
                </Pressable>

                {/* Settings */}

                <Pressable
                  style={({ pressed }) => [
                    {
                      width: 44,
                      height: 44,

                      borderRadius: 14,

                      backgroundColor: C.cardBg,

                      borderWidth: 1,
                      borderColor: C.border,

                      alignItems: "center",
                      justifyContent: "center",

                      opacity: pressed ? 0.9 : 1,
                    },
                    cardShadow,
                  ]}
                >
                  <Settings
                    size={18}
                    color={C.textSecondary}
                    strokeWidth={2}
                  />
                </Pressable>
              </View>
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
              icon={Users}
              label="Total Users"
              value="1,240"
              delta="+8.4%"
              accent={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
            />

            <PrimaryStatCard
              icon={Store}
              label="Active Outlets"
              value="48"
              delta="+2 Baru"
              accent={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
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
              icon={TrendingUp}
              label="API Calls"
              value="24.5k"
              accent={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
            />

            <MiniStatCard
              icon={Activity}
              label="Uptime"
              value="99.98%"
              accent={C.violet}
              soft={C.violetSoft}
              border={C.violetBorder}
            />
          </View>

          {/* ───────────────── MONITORING CARD ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
            }}
          >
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
              {/* Accent */}

              <View
                style={{
                  height: 3,
                  backgroundColor: C.blue,
                  opacity: 0.5,
                }}
              />

              {/* Header */}

              <View
                style={{
                  paddingHorizontal: 18,
                  paddingTop: 18,
                  paddingBottom: 14,

                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: "700",

                      color: C.textLabel,

                      letterSpacing: 1.8,

                      textTransform: "uppercase",

                      marginBottom: 4,
                    }}
                  >
                    Monitoring
                  </Text>

                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: "700",

                      color: C.textPrimary,

                      letterSpacing: -0.2,
                    }}
                  >
                    Traffic & API Calls
                  </Text>
                </View>

                <View
                  style={{
                    backgroundColor: C.blueSoft,

                    borderRadius: 99,

                    paddingHorizontal: 12,
                    paddingVertical: 6,

                    borderWidth: 1,
                    borderColor: C.blueBorder,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: "700",
                      color: C.blue,
                      letterSpacing: 0.4,
                    }}
                  >
                    7 Hari
                  </Text>
                </View>
              </View>

              {/* Chart */}

              <AreaChart title="" data={[]} />
            </View>
          </View>
          
          {/* ───────────────── SYSTEM LOGS ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              marginTop: 24,
            }}
          >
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
              Activity Logs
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
              {/* Accent */}

              <View
                style={{
                  height: 3,
                  backgroundColor: C.red,
                  opacity: 0.5,
                }}
              />

              {/* Header */}

              <View
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 18,

                  flexDirection: "row",
                  alignItems: "center",

                  borderBottomWidth: 1,
                  borderBottomColor: C.border,
                }}
              >
                <View
                  style={{
                    width: 50,
                    height: 50,

                    borderRadius: 16,

                    backgroundColor: C.redSoft,

                    borderWidth: 1,
                    borderColor: C.redBorder,

                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShieldAlert
                    size={20}
                    color={C.red}
                    strokeWidth={2}
                  />
                </View>

                <View
                  style={{
                    flex: 1,
                    marginLeft: 14,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: "700",

                      color: C.textPrimary,

                      letterSpacing: -0.2,

                      marginBottom: 3,
                    }}
                  >
                    System Logs
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "500",

                      color: C.textSecondary,

                      letterSpacing: -0.1,
                    }}
                  >
                    Monitoring aktivitas administrator realtime
                  </Text>
                </View>
              </View>

              {/* Logs */}

              <View
                style={{
                  paddingHorizontal: 18,
                }}
              >
                {LOG_DATA.map((item, index) => (
                  <LogItem
                    key={item.id}
                    log={item}
                    isLast={index === LOG_DATA.length - 1}
                  />
                ))}
              </View>

              {/* Footer */}

              <Pressable
                style={({ pressed }) => [
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",

                    gap: 4,

                    paddingVertical: 16,

                    borderTopWidth: 1,
                    borderTopColor: C.border,

                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: C.blue,

                    letterSpacing: 0.1,
                  }}
                >
                  Lihat Semua Log
                </Text>

                <ChevronRight
                  size={13}
                  color={C.blue}
                  strokeWidth={2.5}
                />
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRIMARY CARD
// ─────────────────────────────────────────────────────────────────────────────

const PrimaryStatCard = ({
  icon: Icon,
  label,
  value,
  delta,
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
        fontSize: 26,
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
        alignSelf: "flex-start",

        backgroundColor: soft,

        borderRadius: 99,

        paddingHorizontal: 10,
        paddingVertical: 5,

        borderWidth: 1,
        borderColor: border,
      }}
    >
      <Text
        style={{
          fontSize: 10,
          fontWeight: "700",

          color: accent,

          letterSpacing: 0.4,
        }}
      >
        {delta}
      </Text>
    </View>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// MINI CARD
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

        paddingHorizontal: 16,
        paddingVertical: 15,

        flexDirection: "row",
        alignItems: "center",
      },
      cardShadow,
    ]}
  >
    <View
      style={{
        width: 42,
        height: 42,

        borderRadius: 14,

        backgroundColor: soft,

        borderWidth: 1,
        borderColor: border,

        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={17} color={accent} strokeWidth={2.1} />
    </View>

    <View
      style={{
        flex: 1,
        marginLeft: 12,
      }}
    >
      <Text
        style={{
          fontSize: 10,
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
          fontSize: 17,
          fontWeight: "800",

          color: C.textPrimary,

          letterSpacing: -0.3,
        }}
      >
        {value}
      </Text>
    </View>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// LOG CONFIG
// ─────────────────────────────────────────────────────────────────────────────

const LOG_CONFIG: Record<
  LogLevel,
  {
    icon: any;
    color: string;
    soft: string;
    border: string;
    label: string;
  }
> = {
  error: {
    icon: AlertTriangle,
    color: C.red,
    soft: C.redSoft,
    border: C.redBorder,
    label: "ERROR",
  },

  success: {
    icon: CheckCircle2,
    color: C.green,
    soft: C.greenSoft,
    border: C.greenBorder,
    label: "SUCCESS",
  },

  info: {
    icon: Info,
    color: C.blue,
    soft: C.blueSoft,
    border: C.blueBorder,
    label: "INFO",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// LOG ITEM
// ─────────────────────────────────────────────────────────────────────────────

const LogItem = ({
  log,
  isLast,
}: {
  log: LogEntry;
  isLast: boolean;
}) => {
  const cfg = LOG_CONFIG[log.level];
  const LevelIcon = cfg.icon;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-start",

        paddingVertical: 16,

        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: C.border,
      }}
    >
      {/* Left */}

      <View
        style={{
          width: 40,
          height: 40,

          borderRadius: 13,

          backgroundColor: cfg.soft,

          borderWidth: 1,
          borderColor: cfg.border,

          alignItems: "center",
          justifyContent: "center",

          flexShrink: 0,
        }}
      >
        <LevelIcon size={16} color={cfg.color} strokeWidth={2.1} />
      </View>

      {/* Middle */}

      <View
        style={{
          flex: 1,

          marginLeft: 14,
          marginRight: 10,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",

            gap: 8,

            marginBottom: 6,

            flexWrap: "wrap",
          }}
        >
          <View
            style={{
              backgroundColor: cfg.soft,

              borderRadius: 99,

              paddingHorizontal: 8,
              paddingVertical: 3,

              borderWidth: 1,
              borderColor: cfg.border,
            }}
          >
            <Text
              style={{
                fontSize: 9,
                fontWeight: "800",

                color: cfg.color,

                letterSpacing: 1,
              }}
            >
              {cfg.label}
            </Text>
          </View>

          <Text
            style={{
              fontSize: 10,
              fontWeight: "500",

              color: C.textMuted,
            }}
          >
            {log.timestamp}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 13,
            fontWeight: "500",

            color: C.textSecondary,

            lineHeight: 18,

            letterSpacing: -0.1,
          }}
        >
          <Text
            style={{
              fontWeight: "700",
              color: C.textPrimary,
            }}
          >
            {log.actor}
          </Text>{" "}
          {log.message}
        </Text>
      </View>

      {/* Right */}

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

          marginTop: 2,
        }}
      >
        <ChevronRight
          size={14}
          color={C.textMuted}
          strokeWidth={2.5}
        />
      </View>
    </View>
  );
};