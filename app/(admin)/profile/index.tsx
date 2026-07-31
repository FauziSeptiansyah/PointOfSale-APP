import React, { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
  Image,
} from "react-native";

import { useRouter } from "expo-router";

import {
  User,
  KeyRound,
  Smartphone,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Activity,
  CheckCircle2,
} from "lucide-react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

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

  // Border
  border: "rgba(0,0,0,0.07)",
  borderMid: "rgba(0,0,0,0.10)",

  // Blue
  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  blueBorder: "rgba(47,111,209,0.15)",

  // Green
  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.15)",

  // Red
  red: "#C43B3B",
  redSoft: "#FBEAEA",
  redBorder: "rgba(196,59,59,0.15)",

  // Violet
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

export default function AdminProfile() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      router.replace("/(auth)/login");
    }, 1500);
  };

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
              Control Center
            </Text>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-end",
              }}
            >
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "800",

                  color: C.textPrimary,

                  letterSpacing: -0.7,

                  lineHeight: 32,
                }}
              >
                Profile Admin
              </Text>

              <Pressable
                onPress={handleLogout}
                disabled={loading}
                style={({ pressed }) => [
                  {
                    flexDirection: "row",
                    alignItems: "center",

                    gap: 6,

                    backgroundColor: C.redSoft,

                    borderRadius: 14,

                    paddingHorizontal: 14,
                    paddingVertical: 10,

                    borderWidth: 1,
                    borderColor: C.redBorder,

                    opacity: pressed ? 0.9 : 1,
                  },
                  cardShadow,
                ]}
              >
                <LogOut size={15} color={C.red} strokeWidth={2.4} />

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",

                    color: C.red,

                    letterSpacing: 0.1,
                  }}
                >
                  {loading ? "Keluar..." : "Keluar"}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* ───────────────── PROFILE CARD ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
            }}
          >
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
                  backgroundColor: C.blue,
                  opacity: 0.55,
                }}
              />

              <View
                style={{
                  padding: 18,
                }}
              >
                {/* ───────────────── PROFILE TOP ───────────────── */}

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  {/* Avatar */}

                  <View
                    style={{
                      width: 74,
                      height: 74,

                      borderRadius: 22,

                      backgroundColor: C.blueSoft,

                      borderWidth: 1,
                      borderColor: C.blueBorder,

                      overflow: "hidden",

                      flexShrink: 0,
                    }}
                  >
                    <Image
                      source={{
                        uri: "https://ui-avatars.com/api/?name=Super+Admin&background=2F6FD1&color=fff&size=150",
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </View>

                  {/* Identity */}

                  <View
                    style={{
                      flex: 1,
                      marginLeft: 16,
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      style={{
                        fontSize: 19,
                        fontWeight: "800",

                        color: C.textPrimary,

                        letterSpacing: -0.45,

                        marginBottom: 4,
                      }}
                    >
                      Super Administrator
                    </Text>

                    <Text
                      numberOfLines={1}
                      style={{
                        fontSize: 13,
                        fontWeight: "500",

                        color: C.textSecondary,
                      }}
                    >
                      admin.pro@enterprise.com
                    </Text>

                    {/* Session Badge */}

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",

                        alignSelf: "flex-start",

                        marginTop: 10,

                        backgroundColor: C.greenSoft,

                        borderRadius: 99,

                        paddingHorizontal: 10,
                        paddingVertical: 5,

                        borderWidth: 1,
                        borderColor: C.greenBorder,

                        gap: 5,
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

                      <Text
                        style={{
                          fontSize: 9,
                          fontWeight: "800",

                          color: C.green,

                          letterSpacing: 1,
                        }}
                      >
                        ACTIVE SESSION
                      </Text>
                    </View>
                  </View>
                </View>

                {/* ───────────────── STATUS BANNER ───────────────── */}

                <View
                  style={{
                    marginTop: 18,

                    backgroundColor: C.blueSoft,

                    borderRadius: 14,

                    borderWidth: 1,
                    borderColor: C.blueBorder,

                    paddingHorizontal: 14,
                    paddingVertical: 12,

                    flexDirection: "row",
                    alignItems: "center",

                    gap: 10,
                  }}
                >
                  <ShieldCheck size={15} color={C.blue} strokeWidth={2.2} />

                  <Text
                    style={{
                      flex: 1,

                      fontSize: 12,
                      fontWeight: "600",

                      color: C.blue,

                      lineHeight: 18,
                    }}
                  >
                    Sistem administrator terlindungi dan monitoring berjalan
                    realtime
                  </Text>

                  <CheckCircle2 size={15} color={C.blue} strokeWidth={2.2} />
                </View>

                {/* ───────────────── INFO BOXES ───────────────── */}

                <View
                  style={{
                    flexDirection: "row",

                    gap: 12,

                    marginTop: 14,
                  }}
                >
                  <InfoBox
                    label="Role Access"
                    value="Main Admin"
                    icon={ShieldCheck}
                    accent={C.violet}
                    soft={C.violetSoft}
                    border={C.violetBorder}
                  />

                  <InfoBox
                    label="Account Status"
                    value="Active"
                    icon={Activity}
                    accent={C.green}
                    soft={C.greenSoft}
                    border={C.greenBorder}
                  />
                </View>

                {/* ───────────────── FOOTER ───────────────── */}

                <View
                  style={{
                    marginTop: 18,

                    paddingTop: 16,

                    borderTopWidth: 1,
                    borderTopColor: C.border,

                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Left */}

                  <View>
                    <Text
                      style={{
                        fontSize: 9,
                        fontWeight: "700",

                        color: C.textLabel,

                        letterSpacing: 1.2,

                        textTransform: "uppercase",

                        marginBottom: 3,
                      }}
                    >
                      Account ID
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "600",

                        color: C.textSecondary,
                      }}
                    >
                      #000188
                    </Text>
                  </View>

                  {/* Button */}

                  <Pressable
                    style={({ pressed }) => [
                      {
                        flexDirection: "row",
                        alignItems: "center",

                        gap: 4,

                        backgroundColor: C.blueSoft,

                        borderRadius: 99,

                        paddingHorizontal: 14,
                        paddingVertical: 8,

                        borderWidth: 1,
                        borderColor: C.blueBorder,

                        opacity: pressed || loading ? 0.75 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "700",

                        color: C.blue,
                      }}
                    >
                      Ubah Profil
                    </Text>

                    <ChevronRight size={13} color={C.blue} strokeWidth={2.5} />
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

          {/* ───────────────── SETTINGS CARD ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              marginTop: 28,
            }}
          >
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
                  backgroundColor: C.violet,
                  opacity: 0.55,
                }}
              />

              {/* ───────────────── SECTION HEADER ───────────────── */}

              <View
                style={{
                  paddingHorizontal: 18,
                  paddingTop: 18,
                  paddingBottom: 14,

                  borderBottomWidth: 1,
                  borderBottomColor: C.border,
                }}
              >
                <Text
                  style={{
                    fontSize: 9,
                    fontWeight: "800",

                    color: C.textLabel,

                    letterSpacing: 1.5,

                    textTransform: "uppercase",

                    marginBottom: 5,
                  }}
                >
                  General Configuration
                </Text>

                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",

                    color: C.textPrimary,

                    letterSpacing: -0.2,
                  }}
                >
                  Pengaturan Administrator
                </Text>
              </View>

              {/* ───────────────── ITEMS ───────────────── */}

              <ProfileItem
                icon={User}
                label="Detail Pribadi"
                desc="Informasi identitas administrator"
                accent={C.blue}
                soft={C.blueSoft}
                border={C.blueBorder}
              />

              <ProfileItem
                icon={KeyRound}
                label="Keamanan Akun"
                desc="Password dan autentikasi login"
                accent={C.violet}
                soft={C.violetSoft}
                border={C.violetBorder}
              />

              <ProfileItem
                icon={Smartphone}
                label="Sesi Login"
                desc="Perangkat aktif yang terhubung"
                accent={C.green}
                soft={C.greenSoft}
                border={C.greenBorder}
                isLastRow
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// INFO BOX
// ─────────────────────────────────────────────────────────────────────────────

const InfoBox = ({ label, value, icon: Icon, accent, soft, border }: any) => (
  <View
    style={[
      {
        flex: 1,

        backgroundColor: C.cardBg,

        borderRadius: 18,

        borderWidth: 1,
        borderColor: C.border,

        padding: 14,
      },
      cardShadow,
    ]}
  >
    {/* Header */}

    <View
      style={{
        width: 38,
        height: 38,

        borderRadius: 13,

        backgroundColor: soft,

        borderWidth: 1,
        borderColor: border,

        alignItems: "center",
        justifyContent: "center",

        marginBottom: 12,
      }}
    >
      <Icon size={16} color={accent} strokeWidth={2.2} />
    </View>

    {/* Label */}

    <Text
      style={{
        fontSize: 9,
        fontWeight: "800",

        color: C.textLabel,

        letterSpacing: 1.3,

        textTransform: "uppercase",

        marginBottom: 5,
      }}
    >
      {label}
    </Text>

    {/* Value */}

    <Text
      style={{
        fontSize: 17,
        fontWeight: "800",

        color: C.textPrimary,

        letterSpacing: -0.35,
      }}
    >
      {value}
    </Text>
  </View>
);

// ─────────────────────────────────────────────────────────────────────────────
// PROFILE ITEM
// ─────────────────────────────────────────────────────────────────────────────

const ProfileItem = ({
  icon: Icon,
  label,
  desc,
  accent,
  soft,
  border,
  isLastRow,
}: any) => (
  <Pressable
    style={({ pressed }) => ({
      flexDirection: "row",
      alignItems: "center",

      paddingHorizontal: 18,
      paddingVertical: 18,

      borderBottomWidth: isLastRow ? 0 : 1,
      borderBottomColor: C.border,

      backgroundColor: pressed ? C.cardInner : "transparent",
    })}
  >
    {/* LEFT ICON */}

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

        flexShrink: 0,
      }}
    >
      <Icon size={21} color={accent} strokeWidth={2.2} />
    </View>

    {/* CENTER */}

    <View
      style={{
        flex: 1,

        marginLeft: 14,
        marginRight: 14,

        justifyContent: "center",
      }}
    >
      <Text
        numberOfLines={1}
        style={{
          fontSize: 15,
          fontWeight: "700",

          color: C.textPrimary,

          letterSpacing: -0.2,
        }}
      >
        {label}
      </Text>

      <Text
        numberOfLines={2}
        style={{
          marginTop: 4,

          fontSize: 12,
          fontWeight: "500",

          color: C.textSecondary,

          lineHeight: 18,
        }}
      >
        {desc}
      </Text>
    </View>

    {/* RIGHT ACTION */}

    <View
      style={{
        width: 34,
        height: 34,

        borderRadius: 11,

        backgroundColor: C.cardInner,

        borderWidth: 1,
        borderColor: C.border,

        alignItems: "center",
        justifyContent: "center",

        flexShrink: 0,
      }}
    >
      <ChevronRight size={16} color={C.textMuted} strokeWidth={2.6} />
    </View>
  </Pressable>
);
