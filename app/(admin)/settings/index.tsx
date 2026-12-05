import React, { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Switch,
  StatusBar,
} from "react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

import {
  Globe,
  Cpu,
  CreditCard,
  BellRing,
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
              Status sistem &amp; preferensi perangkat ini. Konfigurasi sistem penuh ada di Admin Web Portal.
            </Text>
          </View>

          {/* ── SETTINGS LIST ───────────────────────────────── */}
          <View style={{ paddingHorizontal: 20, gap: 12 }}>
            <SettingCard
              icon={Globe}
              title="Status Maintenance Mode"
              desc="Dikonfigurasi dari Admin Web Portal"
              accent={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
              badge="Normal"
            />

            <SettingCard
              icon={Cpu}
              title="Sinkronisasi Database"
              desc="Sinkronisasi otomatis setiap 5 menit"
              accent={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
              badge="Realtime"
              statusOverride="Aktif"
            />

            <SettingCard
              icon={CreditCard}
              title="Payment Gateway"
              desc="Konfigurasi API pembayaran outlet"
              accent={C.violet}
              soft={C.violetSoft}
              border={C.violetBorder}
              badge="Connected"
              statusOverride="Aktif"
            />

            <SettingCard
              icon={BellRing}
              title="Notifikasi di Perangkat Ini"
              desc="Terima push notification pada HP ini"
              accent={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
              badge="Device"
              switchable
              defaultValue
            />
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
  statusOverride,
}: any) => {
  const [enabled, setEnabled] = useState(defaultValue);
  const statusLabel = statusOverride ?? (enabled ? "Enabled" : "Disabled");
  const statusOn = statusOverride ? true : enabled;

  return (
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
          {switchable && (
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
              backgroundColor: statusOn
                ? C.greenSoft
                : C.redSoft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: statusOn
                ? C.greenBorder
                : C.redBorder,
            }}
          >
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 99,
                backgroundColor: statusOn
                  ? C.green
                  : C.red,
              }}
            />

            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: statusOn
                  ? C.green
                  : C.red,
                letterSpacing: 0.5,
              }}
            >
              {statusLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};