import React, { useState } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";

import { useRouter } from "expo-router";

import {
  Mail,
  ChevronLeft,
  ShieldCheck,
  CheckCircle2,
  SendHorizonal,
} from "lucide-react-native";

import { Input } from "@/src/shared/components/ui/Input";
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
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.09,
  shadowRadius: 24,
  elevation: 7,
};

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN
// ─────────────────────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const handleSendOtp = () => {
    const trimmed = email.trim();

    if (!trimmed) {
      setError("Email wajib diisi");
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Format email tidak valid");
      return;
    }

    setError(null);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      router.push({ pathname: "/(auth)/verify-otp", params: { email: trimmed } });
    }, 600);
  };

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

            {/* Back Button */}

            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                {
                  width: 50,
                  height: 50,

                  borderRadius: 16,

                  backgroundColor: C.cardInner,

                  borderWidth: 1,
                  borderColor: C.border,

                  alignItems: "center",
                  justifyContent: "center",

                  marginBottom: 26,

                  opacity: pressed ? 0.9 : 1,
                },
                cardShadow,
              ]}
            >
              <ChevronLeft
                size={22}
                color={C.textPrimary}
                strokeWidth={2.4}
              />
            </Pressable>

            {/* Label */}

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
              Security Access
            </Text>

            {/* Title */}

            <Text
              style={{
                fontSize: 30,
                fontWeight: "800",

                color: C.textPrimary,

                letterSpacing: -0.8,

                lineHeight: 34,

                marginBottom: 10,
              }}
            >
              Reset Password
            </Text>

            {/* Description */}

            <Text
              style={{
                fontSize: 14,
                fontWeight: "500",

                color: C.textSecondary,

                lineHeight: 23,
              }}
            >
              Masukkan email administrator yang terdaftar untuk menerima
              kode OTP dan melanjutkan proses pemulihan akun.
            </Text>
          </View>

          {/* ───────────────── MAIN CARD ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
            }}
          >
            <View
              style={[
                {
                  backgroundColor: C.cardBg,

                  borderRadius: 28,

                  borderWidth: 1,
                  borderColor: C.border,

                  overflow: "hidden",
                },
                cardShadowLg,
              ]}
            >

              {/* Accent Strip */}

              <View
                style={{
                  height: 3,
                  backgroundColor: C.blue,
                  opacity: 0.55,
                }}
              />

              <View
                style={{
                  padding: 20,
                }}
              >

                {/* ───────────────── TOP INFO ───────────────── */}

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >

                  {/* Icon */}

                  <View
                    style={{
                      width: 62,
                      height: 62,

                      borderRadius: 20,

                      backgroundColor: C.blueSoft,

                      borderWidth: 1,
                      borderColor: C.blueBorder,

                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Mail
                      size={28}
                      color={C.blue}
                      strokeWidth={2.2}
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
                        fontSize: 18,
                        fontWeight: "800",

                        color: C.textPrimary,

                        letterSpacing: -0.4,

                        marginBottom: 4,
                      }}
                    >
                      Email Verification
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "500",

                        color: C.textSecondary,

                        lineHeight: 18,
                      }}
                    >
                      Verifikasi identitas administrator melalui email OTP
                    </Text>

                    {/* Badge */}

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
                        SECURE RECOVERY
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
                  <ShieldCheck
                    size={15}
                    color={C.blue}
                    strokeWidth={2.2}
                  />

                  <Text
                    style={{
                      flex: 1,

                      fontSize: 12,
                      fontWeight: "600",

                      color: C.blue,

                      lineHeight: 18,
                    }}
                  >
                    Sistem akan mengirimkan kode OTP aman untuk proses reset
                    password administrator.
                  </Text>

                  <CheckCircle2
                    size={15}
                    color={C.blue}
                    strokeWidth={2.2}
                  />
                </View>

                {/* ───────────────── FORM ───────────────── */}

                <View
                  style={{
                    marginTop: 20,
                  }}
                >
                  <Input
                    label="Email Terdaftar"
                    placeholder="nama@outlet.com"
                    leftIcon={Mail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      if (error) setError(null);
                    }}
                    error={error ?? undefined}
                  />
                </View>

                {/* ───────────────── FOOTER ───────────────── */}

                <View
                  style={{
                    marginTop: 22,

                    paddingTop: 18,

                    borderTopWidth: 1,
                    borderTopColor: C.border,
                  }}
                >

                  {/* Info */}

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",

                      marginBottom: 18,
                    }}
                  >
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
                        Recovery Method
                      </Text>

                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: "600",

                          color: C.textSecondary,
                        }}
                      >
                        OTP Verification
                      </Text>
                    </View>

                    <View
                      style={{
                        backgroundColor: C.greenSoft,

                        borderRadius: 99,

                        paddingHorizontal: 10,
                        paddingVertical: 5,

                        borderWidth: 1,
                        borderColor: C.greenBorder,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 9,
                          fontWeight: "800",

                          color: C.green,

                          letterSpacing: 1,
                        }}
                      >
                        ENCRYPTED
                      </Text>
                    </View>
                  </View>

                  {/* Button */}

                  <Pressable
                    onPress={handleSendOtp}
                    disabled={sending}
                    style={({ pressed }) => [
                      {
                        height: 54,

                        borderRadius: 18,

                        backgroundColor: C.blue,

                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",

                        gap: 8,

                        opacity: pressed || sending ? 0.7 : 1,
                      },
                      cardShadow,
                    ]}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "800",

                        color: "#FFFFFF",

                        letterSpacing: 0.2,
                      }}
                    >
                      {sending ? "Mengirim..." : "Kirim Kode OTP"}
                    </Text>

                    {!sending && (
                      <SendHorizonal
                        size={16}
                        color="#FFFFFF"
                        strokeWidth={2.5}
                      />
                    )}
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}