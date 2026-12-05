import React, { useEffect, useRef, useState } from "react";

import {
  Alert,
  View,
  Text,
  TextInput,
  Pressable,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

import {
  ShieldCheck,
  ChevronLeft,
  MailCheck,
  RefreshCcw,
  CheckCircle2,
} from "lucide-react-native";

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
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.09,
  shadowRadius: 22,
  elevation: 7,
};

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN
// ─────────────────────────────────────────────────────────────────────────────

const RESEND_COOLDOWN_SECONDS = 102;

export default function VerifyOtp() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email?: string }>();

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => Math.max(prev - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleChange = (value: string, index: number) => {
    const clean = value.replace(/[^0-9]/g, "");

    const newOtp = [...otp];
    newOtp[index] = clean;

    setOtp(newOtp);
    if (error) setError(null);

    if (clean && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (
    key: string,
    index: number
  ) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    setCooldown(RESEND_COOLDOWN_SECONDS);
    setOtp(["", "", "", ""]);
    setError(null);
    inputRefs.current[0]?.focus();
    Alert.alert("Kode Terkirim", `Kode OTP baru telah dikirim ke ${email ?? "email kamu"}.`);
  };

  const handleVerify = () => {
    if (otp.some((digit) => digit === "")) {
      setError("Masukkan 4 digit kode OTP terlebih dahulu");
      return;
    }
    router.replace("/(auth)/login");
  };

  const timerLabel = `${String(Math.floor(cooldown / 60)).padStart(2, "0")}:${String(
    cooldown % 60
  ).padStart(2, "0")}`;

  return (
    <AppContainer>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={C.pageBg}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{
          flex: 1,
          backgroundColor: C.pageBg,
        }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 40,
          }}
        >

          {/* ───────────────── HEADER ───────────────── */}

          <View
            style={{
              paddingHorizontal: 20,
              paddingTop: 58,
            }}
          >

            {/* Back Button */}

            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                {
                  width: 48,
                  height: 48,

                  borderRadius: 16,

                  backgroundColor: C.cardInner,

                  borderWidth: 1,
                  borderColor: C.border,

                  alignItems: "center",
                  justifyContent: "center",

                  marginBottom: 26,

                  opacity: pressed ? 0.88 : 1,
                },
                cardShadow,
              ]}
            >
              <ChevronLeft
                size={22}
                color={C.textPrimary}
                strokeWidth={2.5}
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
              Authentication
            </Text>

            {/* Title */}

            <Text
              style={{
                fontSize: 28,
                fontWeight: "800",

                color: C.textPrimary,

                letterSpacing: -0.7,

                lineHeight: 32,
              }}
            >
              Verifikasi OTP
            </Text>

            {/* Desc */}

            <Text
              style={{
                marginTop: 10,

                fontSize: 14,
                fontWeight: "500",

                color: C.textSecondary,

                lineHeight: 24,
              }}
            >
              Masukkan 4 digit kode OTP yang telah dikirim ke{" "}
              {email ? <Text style={{ fontWeight: "700", color: C.textPrimary }}>{email}</Text> : "email administrator Anda"}.
            </Text>
          </View>

          {/* ───────────────── MAIN CARD ───────────────── */}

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
                  backgroundColor: C.blue,
                  opacity: 0.55,
                }}
              />

              <View
                style={{
                  padding: 20,
                }}
              >

                {/* ───────────────── ICON HEADER ───────────────── */}

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >

                  {/* Icon */}

                  <View
                    style={{
                      width: 58,
                      height: 58,

                      borderRadius: 18,

                      backgroundColor: C.blueSoft,

                      borderWidth: 1,
                      borderColor: C.blueBorder,

                      alignItems: "center",
                      justifyContent: "center",

                      flexShrink: 0,
                    }}
                  >
                    <MailCheck
                      size={24}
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
                        fontSize: 17,
                        fontWeight: "800",

                        color: C.textPrimary,

                        letterSpacing: -0.3,

                        marginBottom: 4,
                      }}
                    >
                      OTP Verification
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "500",

                        color: C.textSecondary,

                        lineHeight: 18,
                      }}
                    >
                      Validasi keamanan akun administrator
                    </Text>
                  </View>

                  {/* Badge */}

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",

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
                      SECURE
                    </Text>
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
                    Kode verifikasi dikirim secara terenkripsi dan
                    hanya berlaku selama beberapa menit.
                  </Text>

                  <CheckCircle2
                    size={15}
                    color={C.blue}
                    strokeWidth={2.2}
                  />
                </View>

                {/* ───────────────── OTP SECTION ───────────────── */}

                <View
                  style={{
                    marginTop: 22,
                  }}
                >

                  {/* Label */}

                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: "800",

                      color: C.textLabel,

                      letterSpacing: 1.5,

                      textTransform: "uppercase",

                      marginBottom: 14,
                    }}
                  >
                    Verification Code
                  </Text>

                  {/* OTP Row */}

                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",

                      gap: 10,
                    }}
                  >
                    {[0, 1, 2, 3].map((i) => (
                      <View
                        key={i}
                        style={[
                          {
                            flex: 1,

                            height: 74,

                            borderRadius: 20,

                            backgroundColor: C.cardInner,

                            borderWidth: 1,
                            borderColor: C.border,

                            alignItems: "center",
                            justifyContent: "center",
                          },
                          cardShadow,
                        ]}
                      >
                        <TextInput
                          ref={(el) => {
                            inputRefs.current[i] = el;
                          }}
                          value={otp[i]}
                          onChangeText={(v) =>
                            handleChange(v, i)
                          }
                          onKeyPress={({ nativeEvent }) =>
                            handleBackspace(
                              nativeEvent.key,
                              i
                            )
                          }
                          maxLength={1}
                          keyboardType="number-pad"
                          textAlign="center"
                          selectionColor={C.blue}
                          style={{
                            width: "100%",
                            height: "100%",

                            fontSize: 28,
                            fontWeight: "800",

                            color: C.textPrimary,
                          }}
                        />
                      </View>
                    ))}
                  </View>

                  {error && (
                    <Text
                      style={{
                        marginTop: 10,
                        fontSize: 12,
                        fontWeight: "600",
                        color: C.red,
                      }}
                    >
                      {error}
                    </Text>
                  )}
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

                  {/* Resend */}

                  <Pressable
                    onPress={handleResend}
                    disabled={cooldown > 0}
                    style={({ pressed }) => ({
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",

                      gap: 7,

                      opacity: cooldown > 0 ? 0.4 : pressed ? 0.75 : 1,
                    })}
                  >
                    <RefreshCcw
                      size={14}
                      color={C.blue}
                      strokeWidth={2.4}
                    />

                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "700",

                        color: C.blue,
                      }}
                    >
                      Kirim Ulang Kode OTP
                    </Text>
                  </Pressable>

                  {/* Timer */}

                  <Text
                    style={{
                      textAlign: "center",

                      marginTop: 10,

                      fontSize: 11,
                      fontWeight: "500",

                      color: C.textMuted,
                    }}
                  >
                    {cooldown > 0
                      ? `Kode akan kadaluarsa dalam ${timerLabel}`
                      : "Kode kadaluarsa — kirim ulang untuk lanjut"}
                  </Text>

                  {/* Button */}

                  <Pressable
                    onPress={handleVerify}
                    style={({ pressed }) => [
                      {
                        marginTop: 22,

                        height: 56,

                        borderRadius: 18,

                        backgroundColor: C.blue,

                        borderWidth: 1,
                        borderColor: C.blue,

                        alignItems: "center",
                        justifyContent: "center",

                        opacity: pressed ? 0.9 : 1,
                      },
                      cardShadowLg,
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
                      Verifikasi & Lanjut
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </AppContainer>
  );
}