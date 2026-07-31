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
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Info,
  ChevronRight,
  Clock3,
  Globe,
  Smartphone,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

type LogLevel = "warning" | "success" | "info";

interface LogItemType {
  id: number;
  level: LogLevel;
  title: string;
  description: string;
  timestamp: string;
  device: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

const LOGS: LogItemType[] = [
  {
    id: 1,
    level: "warning",
    title: "Failed Login Attempt",
    description: "IP: 192.168.1.10 • User: unknown_device",
    timestamp: "12 Mei 2026 • 14:20",
    device: "Chrome Desktop",
  },
  {
    id: 2,
    level: "success",
    title: "Role Permission Updated",
    description: "Administrator updated access control permissions",
    timestamp: "12 Mei 2026 • 13:42",
    device: "Admin Dashboard",
  },
  {
    id: 3,
    level: "info",
    title: "API Health Monitoring",
    description: "System monitoring executed successfully realtime",
    timestamp: "12 Mei 2026 • 11:28",
    device: "System Service",
  },
  {
    id: 4,
    level: "warning",
    title: "Suspicious Device Session",
    description: "Detected login from unrecognized mobile device",
    timestamp: "11 Mei 2026 • 22:14",
    device: "Android Mobile",
  },
  {
    id: 5,
    level: "success",
    title: "Database Backup Completed",
    description: "Automatic cloud backup completed successfully",
    timestamp: "11 Mei 2026 • 20:03",
    device: "Cloud Infrastructure",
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
  warning: {
    icon: AlertTriangle,
    color: C.amber,
    soft: C.amberSoft,
    border: C.amberBorder,
    label: "WARNING",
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
// SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function SystemLogs() {
  return (
    <AppContainer>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={C.pageBg}
      />

      <View
        style={{
          flex: 1,
          backgroundColor: C.pageBg,
        }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 56,
          }}
        >

          {/* ───────────────── HEADER ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              paddingTop: 58,
              paddingBottom: 24,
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
              Security Center
            </Text>

            <Text
              style={{
                fontSize: 28,
                fontWeight: "800",

                color: C.textPrimary,

                letterSpacing: -0.7,

                lineHeight: 32,
              }}
            >
              Audit Logs
            </Text>
          </View>

          {/* ───────────────── SYSTEM STATUS ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
            }}
          >
            <View
              style={[
                {
                  backgroundColor: C.blueSoft,

                  borderRadius: 24,

                  borderWidth: 1,
                  borderColor: C.blueBorder,

                  padding: 18,

                  flexDirection: "row",
                  alignItems: "center",
                },
                cardShadow,
              ]}
            >

              {/* Icon */}

              <View
                style={{
                  width: 54,
                  height: 54,

                  borderRadius: 18,

                  backgroundColor: "#FFFFFF",

                  borderWidth: 1,
                  borderColor: C.blueBorder,

                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShieldAlert
                  size={26}
                  color={C.blue}
                  strokeWidth={2}
                />
              </View>

              {/* Content */}

              <View
                style={{
                  flex: 1,
                  marginLeft: 16,
                }}
              >
                <Text
                  style={{
                    fontSize: 17,
                    fontWeight: "800",

                    color: C.blue,

                    letterSpacing: -0.3,

                    marginBottom: 3,
                  }}
                >
                  Security Monitoring Active
                </Text>

                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "500",

                    color: C.blue,

                    opacity: 0.75,

                    lineHeight: 18,
                  }}
                >
                  Seluruh aktivitas administrator dan device dimonitor realtime
                </Text>
              </View>
            </View>
          </View>

          {/* ───────────────── LOGS ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              marginTop: 28,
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
              Activity Timeline
            </Text>

            <View
              style={[
                {
                  backgroundColor: C.cardBg,

                  borderRadius: 24,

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
                  backgroundColor: C.amber,
                  opacity: 0.55,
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

                {/* Icon */}

                <View
                  style={{
                    width: 50,
                    height: 50,

                    borderRadius: 16,

                    backgroundColor: C.amberSoft,

                    borderWidth: 1,
                    borderColor: C.amberBorder,

                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShieldAlert
                    size={21}
                    color={C.amber}
                    strokeWidth={2}
                  />
                </View>

                {/* Content */}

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

                      marginBottom: 3,
                    }}
                  >
                    System Activities
                  </Text>

                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "500",

                      color: C.textSecondary,
                    }}
                  >
                    Riwayat audit dan keamanan administrator
                  </Text>
                </View>
              </View>

              {/* Logs */}

              <View
                style={{
                  paddingHorizontal: 18,
                }}
              >
                {LOGS.map((item, index) => (
                  <LogItem
                    key={item.id}
                    item={item}
                    isLast={index === LOGS.length - 1}
                  />
                ))}
              </View>

              {/* Footer */}

              <Pressable
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",

                  gap: 4,

                  paddingVertical: 16,

                  borderTopWidth: 1,
                  borderTopColor: C.border,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "700",
                    color: C.blue,
                  }}
                >
                  Lihat Semua Aktivitas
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
// LOG ITEM
// ─────────────────────────────────────────────────────────────────────────────

const LogItem = ({
  item,
  isLast,
}: {
  item: LogItemType;
  isLast: boolean;
}) => {
  const cfg = LOG_CONFIG[item.level];
  const LevelIcon = cfg.icon;

  return (
    <Pressable
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "flex-start",

        paddingVertical: 16,

        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: C.border,

        opacity: pressed ? 0.96 : 1,
      })}
    >

      {/* Left */}

      <View
        style={{
          width: 42,
          height: 42,

          borderRadius: 13,

          backgroundColor: cfg.soft,

          borderWidth: 1,
          borderColor: cfg.border,

          alignItems: "center",
          justifyContent: "center",

          flexShrink: 0,
        }}
      >
        <LevelIcon
          size={16}
          color={cfg.color}
          strokeWidth={2.1}
        />
      </View>

      {/* Center */}

      <View
        style={{
          flex: 1,

          marginLeft: 14,
          marginRight: 10,
        }}
      >

        {/* Top */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",

            gap: 8,

            marginBottom: 7,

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

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",

              gap: 4,
            }}
          >
            <Clock3
              size={10}
              color={C.textMuted}
              strokeWidth={2}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "500",

                color: C.textMuted,
              }}
            >
              {item.timestamp}
            </Text>
          </View>
        </View>

        {/* Title */}

        <Text
          style={{
            fontSize: 14,
            fontWeight: "700",

            color: C.textPrimary,

            lineHeight: 20,

            marginBottom: 4,
          }}
        >
          {item.title}
        </Text>

        {/* Desc */}

        <Text
          style={{
            fontSize: 12,
            fontWeight: "500",

            color: C.textSecondary,

            lineHeight: 19,
          }}
        >
          {item.description}
        </Text>

        {/* Bottom Meta */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",

            gap: 12,

            marginTop: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",

              gap: 5,
            }}
          >
            <Globe
              size={11}
              color={C.textMuted}
              strokeWidth={2}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "600",

                color: C.textMuted,
              }}
            >
              192.168.1.10
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",

              gap: 5,
            }}
          >
            <Smartphone
              size={11}
              color={C.textMuted}
              strokeWidth={2}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "600",

                color: C.textMuted,
              }}
            >
              {item.device}
            </Text>
          </View>
        </View>
      </View>

      {/* Right */}

      <View
        style={{
          width: 30,
          height: 30,

          borderRadius: 10,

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
    </Pressable>
  );
};