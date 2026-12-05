import React from "react";
import {
  Alert,
  ScrollView,
  View,
  Text,
  Pressable,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { useAppDispatch } from "@/src/lib/redux";
import { logoutThunk } from "@/src/core/store/slices/auth.slice";
import { LOGIN_ROUTE } from "@/src/core/config/routes";

import {
  Clock,
  Wallet,
  ShoppingCart,
  UserCheck,
  CreditCard,
  TrendingUp,
  LogOut,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS — same system as admin dashboard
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
// SHADOWS — same as admin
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
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

const QUICK_ACTIONS = [
  {
    id: 1,
    icon: UserCheck,
    title: "Absensi Masuk / Keluar",
    desc: "Catat kehadiran shift hari ini",
    accent: C.blue,
    soft: C.blueSoft,
    border: C.blueBorder,
  },
  {
    id: 2,
    icon: Wallet,
    title: "Input Kas Awal",
    desc: "Sesuaikan saldo laci uang",
    accent: C.amber,
    soft: C.amberSoft,
    border: C.amberBorder,
  },
  {
    id: 3,
    icon: CreditCard,
    title: "Rekap Pembayaran",
    desc: "Ringkasan metode bayar shift ini",
    accent: C.violet,
    soft: C.violetSoft,
    border: C.violetBorder,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function CashierDashboard() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleEndShift = () => {
    Alert.alert(
      "Akhiri Shift Sekarang?",
      "Kamu akan keluar dari akun kasir. Pastikan kas sudah direkap sebelum melanjutkan.",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Akhiri Shift",
          style: "destructive",
          onPress: async () => {
            await dispatch(logoutThunk());
            router.replace(LOGIN_ROUTE);
          },
        },
      ]
    );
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
                  Dashboard Kasir
                </Text>

                <Text
                  style={{
                    fontSize: 13,
                    color: C.textMuted,
                    marginTop: 6,
                    letterSpacing: -0.1,
                  }}
                >
                  Ringkasan aktivitas dan shift hari ini.
                </Text>
              </View>

              {/* Clock badge */}
              <View
                style={[
                  {
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    backgroundColor: C.cardBg,
                    borderRadius: 14,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    borderWidth: 1,
                    borderColor: C.border,
                  },
                  cardShadow,
                ]}
              >
                <Clock size={15} color={C.textSecondary} strokeWidth={2} />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: C.textPrimary,
                    letterSpacing: -0.2,
                  }}
                >
                  08:00
                </Text>
              </View>
            </View>
          </View>

          {/* ───────────────── SHIFT CARD ───────────────── */}

          <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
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
              {/* Accent stripe — green karena shift aktif */}
              <View
                style={{
                  height: 3,
                  backgroundColor: C.green,
                  opacity: 0.5,
                }}
              />

              <View
                style={{
                  paddingHorizontal: 18,
                  paddingTop: 18,
                  paddingBottom: 20,
                }}
              >
                {/* Top row */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 16,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <View
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 14,
                        backgroundColor: C.greenSoft,
                        borderWidth: 1,
                        borderColor: C.greenBorder,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Clock size={18} color={C.green} strokeWidth={2.1} />
                    </View>

                    <View>
                      <Text
                        style={{
                          fontSize: 10,
                          fontWeight: "700",
                          color: C.textLabel,
                          letterSpacing: 1.5,
                          textTransform: "uppercase",
                          marginBottom: 3,
                        }}
                      >
                        Status Shift
                      </Text>
                      <Text
                        style={{
                          fontSize: 15,
                          fontWeight: "700",
                          color: C.textPrimary,
                          letterSpacing: -0.2,
                        }}
                      >
                        Shift Pagi Aktif
                      </Text>
                    </View>
                  </View>

                  {/* Active badge */}
                  <View
                    style={{
                      backgroundColor: C.greenSoft,
                      borderRadius: 99,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderWidth: 1,
                      borderColor: C.greenBorder,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 10,
                        fontWeight: "700",
                        color: C.green,
                        letterSpacing: 0.4,
                      }}
                    >
                      Aktif
                    </Text>
                  </View>
                </View>

                {/* Divider */}
                <View
                  style={{
                    height: 1,
                    backgroundColor: C.border,
                    marginBottom: 16,
                  }}
                />

                {/* Shift info row */}
                <View style={{ flexDirection: "row", gap: 12 }}>
                  <ShiftInfo label="Mulai Shift" value="08:00 WIB" />
                  <View style={{ width: 1, backgroundColor: C.border }} />
                  <ShiftInfo label="Durasi" value="04j 20m 15d" highlight />
                  <View style={{ width: 1, backgroundColor: C.border }} />
                  <ShiftInfo label="Kasir" value="Ahmad R." />
                </View>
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
              icon={Wallet}
              label="Tunai di Laci"
              value="Rp 1,25jt"
              delta="Shift ini"
              accent={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
            />

            <PrimaryStatCard
              icon={ShoppingCart}
              label="Total Order"
              value="42 Nota"
              delta="+5 sejam lalu"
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
              icon={TrendingUp}
              label="Avg. Transaksi"
              value="Rp 42rb"
              accent={C.amber}
              soft={C.amberSoft}
              border={C.amberBorder}
            />

            <MiniStatCard
              icon={CreditCard}
              label="Non-Tunai"
              value="18 Nota"
              accent={C.violet}
              soft={C.violetSoft}
              border={C.violetBorder}
            />
          </View>

          {/* ───────────────── QUICK ACTIONS ───────────────── */}

          <View style={{ paddingHorizontal: 20, marginTop: 4 }}>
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
              Aksi Cepat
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
              <View
                style={{
                  height: 3,
                  backgroundColor: C.blue,
                  opacity: 0.5,
                }}
              />

              <View style={{ paddingHorizontal: 18 }}>
                {QUICK_ACTIONS.map((item, index) => (
                  <ActionItem
                    key={item.id}
                    item={item}
                    isLast={index === QUICK_ACTIONS.length - 1}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* ───────────────── END SHIFT ───────────────── */}

          <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
            <Pressable
              onPress={handleEndShift}
              style={({ pressed }) => [
                {
                  backgroundColor: C.redSoft,
                  borderRadius: 22,
                  borderWidth: 1,
                  borderColor: C.redBorder,
                  paddingVertical: 18,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  opacity: pressed ? 0.85 : 1,
                },
                cardShadow,
              ]}
            >
              <LogOut size={16} color={C.red} strokeWidth={2.5} />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "800",
                  color: C.red,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                Akhiri Shift Sekarang
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SHIFT INFO — label + value inline
// ─────────────────────────────────────────────────────────────────────────────

const ShiftInfo = ({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <View style={{ flex: 1 }}>
    <Text
      style={{
        fontSize: 10,
        fontWeight: "700",
        color: C.textLabel,
        letterSpacing: 1.2,
        textTransform: "uppercase",
        marginBottom: 4,
      }}
    >
      {label}
    </Text>
    <Text
      style={{
        fontSize: 14,
        fontWeight: "800",
        color: highlight ? C.green : C.textPrimary,
        letterSpacing: -0.3,
      }}
    >
      {value}
    </Text>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// PRIMARY STAT CARD — sama persis dengan admin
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
// MINI STAT CARD — sama persis dengan admin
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

    <View style={{ flex: 1, marginLeft: 12 }}>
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
// ACTION ITEM — mirip LogItem di admin
// ─────────────────────────────────────────────────────────────────────────────

const ActionItem = ({
  item,
  isLast,
}: {
  item: (typeof QUICK_ACTIONS)[0];
  isLast: boolean;
}) => {
  const Icon = item.icon;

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
      {/* Left icon */}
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

      {/* Text */}
      <View style={{ flex: 1, marginLeft: 14, marginRight: 10 }}>
        <Text
          style={{
            fontSize: 14,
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
          }}
        >
          {item.desc}
        </Text>
      </View>
    </View>
  );
};