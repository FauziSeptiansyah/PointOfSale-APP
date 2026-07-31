import React, { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  Switch,
  StatusBar,
} from "react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

import {
  Globe,
  Cpu,
  CreditCard,
  BellRing,
  ChevronRight,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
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

  violet: "#6D51A1",
  violetSoft: "#F0ECF9",
  violetBorder: "rgba(109,81,161,0.15)",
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
// SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminSettings() {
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
            paddingBottom: 52,
          }}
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
              System Settings
            </Text>

            <Text
              style={{
                fontSize: 13,
                color: C.textMuted,
                marginTop: 6,
                letterSpacing: -0.1,
              }}
            >
              Konfigurasi dan kontrol sistem utama.
            </Text>
          </View>

          {/* ── SETTINGS LIST ───────────────────────────────── */}
          <View style={{ paddingHorizontal: 20, gap: 12 }}>
            <SettingCard
              icon={Globe}
              title="Maintenance Mode"
              desc="Nonaktifkan akses publik sementara"
              accent={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
              badge="Maintenance"
              switchable
            />

            <SettingCard
              icon={Cpu}
              title="Auto Sync Database"
              desc="Sinkronisasi otomatis setiap 5 menit"
              accent={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
              badge="Realtime"
              switchable
              defaultValue
            />

            <SettingCard
              icon={CreditCard}
              title="Payment Gateway"
              desc="Konfigurasi API pembayaran outlet"
              accent={C.violet}
              soft={C.violetSoft}
              border={C.violetBorder}
              badge="Connected"
            />

            <SettingCard
              icon={BellRing}
              title="Push Notifications"
              desc="Distribusi notifikasi seluruh cabang"
              accent={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
              badge="Enabled"
              switchable
              defaultValue
            />
          </View>

          {/* ── DANGER ZONE ─────────────────────────────────── */}
          <View
            style={{
              paddingHorizontal: 20,
              marginTop: 28,
            }}
          >
            <Pressable
              style={({ pressed }) => [
                {
                  backgroundColor: C.cardBg,
                  borderRadius: 22,
                  borderWidth: 1,
                  borderColor: C.redBorder,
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
                  backgroundColor: C.red,
                  opacity: 0.5,
                }}
              />

              <View style={{ padding: 18 }}>
                {/* ── ROW 1 ───────────────────────────── */}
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
                      backgroundColor: C.redSoft,
                      borderWidth: 1,
                      borderColor: C.redBorder,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AlertTriangle
                      size={20}
                      color={C.red}
                      strokeWidth={2.1}
                    />
                  </View>

                  {/* Content */}
                  <View style={{ marginLeft: 13, flex: 1 }}>
                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: "700",
                        color: C.textPrimary,
                        letterSpacing: -0.2,
                        marginBottom: 4,
                      }}
                    >
                      Danger Zone
                    </Text>

                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: "500",
                        color: C.textMuted,
                        letterSpacing: 0.1,
                      }}
                    >
                      Konfigurasi dan tindakan sensitif sistem
                    </Text>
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

                {/* ── BADGES ─────────────────────────── */}
                <View
                  style={{
                    marginTop: 14,
                    flexDirection: "row",
                    gap: 8,
                  }}
                >
                  {/* Critical */}
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                      backgroundColor: C.redSoft,
                      borderRadius: 99,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderWidth: 1,
                      borderColor: C.redBorder,
                    }}
                  >
                    <AlertTriangle
                      size={11}
                      color={C.red}
                      strokeWidth={2.2}
                    />

                    <Text
                      style={{
                        fontSize: 10,
                        fontWeight: "700",
                        color: C.red,
                        letterSpacing: 0.5,
                      }}
                    >
                      Critical
                    </Text>
                  </View>

                  {/* Backup */}
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                      backgroundColor: C.amberSoft,
                      borderRadius: 99,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderWidth: 1,
                      borderColor: C.amberBorder,
                    }}
                  >
                    <View
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: 99,
                        backgroundColor: C.amber,
                      }}
                    />

                    <Text
                      style={{
                        fontSize: 10,
                        fontWeight: "700",
                        color: C.amber,
                        letterSpacing: 0.5,
                      }}
                    >
                      Backup Required
                    </Text>
                  </View>
                </View>

                {/* ── WARNING ROW ────────────────────── */}
                <View
                  style={{
                    marginTop: 12,
                    flexDirection: "row",
                    gap: 10,
                  }}
                >
                  {/* Warning */}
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
                    <AlertTriangle
                      size={12}
                      color={C.red}
                      strokeWidth={2}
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
                        Warning
                      </Text>

                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: "600",
                          color: C.textSecondary,
                          letterSpacing: -0.1,
                        }}
                      >
                        Permanent Reset
                      </Text>
                    </View>
                  </View>

                  {/* Backup */}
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
                        backgroundColor: C.green,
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
                        Last Backup
                      </Text>

                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: "600",
                          color: C.textSecondary,
                          letterSpacing: -0.1,
                        }}
                      >
                        2 Jam Lalu
                      </Text>
                    </View>
                  </View>
                </View>

                {/* ── FOOTER ─────────────────────────── */}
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
                  <Text
                    style={{
                      fontSize: 12,
                      color: C.textMuted,
                      letterSpacing: -0.1,
                      flex: 1,
                    }}
                    numberOfLines={1}
                  >
                    Reset database akan menghapus seluruh data transaksi.
                  </Text>

                  <Pressable
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 3,
                      backgroundColor: C.redSoft,
                      borderRadius: 99,
                      paddingHorizontal: 13,
                      paddingVertical: 7,
                      borderWidth: 1,
                      borderColor: C.redBorder,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "700",
                        color: C.red,
                        letterSpacing: 0.1,
                      }}
                    >
                      Reset DB
                    </Text>

                    <RotateCcw
                      size={13}
                      color={C.red}
                      strokeWidth={2.5}
                    />
                  </Pressable>
                </View>
              </View>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SETTING CARD
// ─────────────────────────────────────────────────────────────────────────────

const SettingCard = ({
  icon: Icon,
  title,
  desc,
  accent,
  soft,
  border,
  badge,
  switchable,
  defaultValue,
}: any) => {
  const [enabled, setEnabled] = useState(defaultValue);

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
          backgroundColor: accent,
          opacity: 0.5,
        }}
      />

      <View style={{ padding: 18 }}>
        {/* ── ROW 1 ───────────────────────────── */}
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
              backgroundColor: soft,
              borderWidth: 1,
              borderColor: border,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon
              size={20}
              color={accent}
              strokeWidth={2.1}
            />
          </View>

          {/* Content */}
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
              {title}
            </Text>

            <Text
              style={{
                fontSize: 11,
                fontWeight: "500",
                color: C.textMuted,
                letterSpacing: 0.1,
              }}
              numberOfLines={2}
            >
              {desc}
            </Text>
          </View>

          {/* Right */}
          {switchable ? (
            <Switch
              value={enabled}
              onValueChange={setEnabled}
              trackColor={{
                false: "#D7D7D7",
                true: accent,
              }}
              thumbColor="#FFFFFF"
              style={{
                transform: [{ scaleX: 0.82 }, { scaleY: 0.82 }],
              }}
            />
          ) : (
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
              <ChevronRight
                size={15}
                color={C.textSecondary}
                strokeWidth={2}
              />
            </Pressable>
          )}
        </View>

        {/* ── BADGES ─────────────────────────── */}
        <View
          style={{
            marginTop: 14,
            flexDirection: "row",
            gap: 8,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: soft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: border,
            }}
          >
            <Icon
              size={11}
              color={accent}
              strokeWidth={2.2}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: accent,
                letterSpacing: 0.5,
              }}
            >
              {badge}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: enabled
                ? C.greenSoft
                : C.redSoft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: enabled
                ? C.greenBorder
                : C.redBorder,
            }}
          >
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 99,
                backgroundColor: enabled
                  ? C.green
                  : C.red,
              }}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: enabled
                  ? C.green
                  : C.red,
                letterSpacing: 0.5,
              }}
            >
              {enabled ? "Enabled" : "Disabled"}
            </Text>
          </View>
        </View>

        {/* ── FOOTER ─────────────────────────── */}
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
          <Text
            style={{
              fontSize: 12,
              color: C.textMuted,
              letterSpacing: -0.1,
              flex: 1,
            }}
            numberOfLines={1}
          >
            System configuration · Active
          </Text>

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