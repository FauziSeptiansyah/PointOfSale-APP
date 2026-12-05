import React, { useState } from "react";

import { Pressable, Text, View } from "react-native";

import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { Input } from "@/src/shared/components/ui/Input";
import { useAppDispatch } from "@/src/lib/redux";
import { loginThunk } from "@/src/core/store/slices/auth.slice";
import { loginSchema, type LoginFormValues } from "@/src/shared/schemas/auth.schema";
import { ROLE_DASHBOARD_ROUTE } from "@/src/core/config/routes";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",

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

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleLogin = handleSubmit(async (values) => {
    setFormError(null);
    setLoading(true);
    try {
      const user = await dispatch(loginThunk(values)).unwrap();
      router.replace(ROLE_DASHBOARD_ROUTE[user.role] as any);
    } catch (err) {
      setFormError(typeof err === "string" ? err : "Gagal masuk, coba lagi.");
    } finally {
      setLoading(false);
    }
  });

  return (
    // ✅ useScroll handles scrolling, avoidKeyboard handles keyboard
    // Hapus KeyboardAvoidingView & ScrollView manual — AppContainer yang handle
    <AppContainer useScroll avoidKeyboard scrollPaddingBottom={80}>
      {/* ───────────────── HEADER ───────────────── */}

      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 70,
          paddingBottom: 26,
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
          Login Administrator
        </Text>

        <Text
          style={{
            fontSize: 14,
            fontWeight: "500",
            color: C.textSecondary,
            lineHeight: 22,
          }}
        >
          Masuk untuk mengakses monitoring outlet, pengaturan sistem, transaksi,
          dan dashboard administrator.
        </Text>
      </View>

      {/* ───────────────── AUTH CARD ───────────────── */}

      <View style={{ paddingHorizontal: 20 }}>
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

          <View style={{ padding: 20 }}>
            {/* ───────────────── TOP BRAND ───────────────── */}

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              {/* Logo */}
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
                <ShieldCheck size={28} color={C.blue} strokeWidth={2.2} />
              </View>

              {/* Content */}
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "800",
                    color: C.textPrimary,
                    letterSpacing: -0.4,
                    marginBottom: 4,
                  }}
                >
                  POS Enterprise
                </Text>

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "500",
                    color: C.textSecondary,
                    lineHeight: 18,
                  }}
                >
                  Secure administrator authentication system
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
                    SYSTEM SECURED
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
                Sistem login terenkripsi dan dipantau realtime oleh security
                infrastructure.
              </Text>
              <CheckCircle2 size={15} color={C.blue} strokeWidth={2.2} />
            </View>

            {/* ───────────────── FORM ───────────────── */}

            <View style={{ marginTop: 18 }}>
              {/* Email */}
              <View style={{ marginBottom: 16 }}>
                <Controller
                  control={control}
                  name="email"
                  render={({ field }) => (
                    <Input
                      label="Email Bisnis"
                      placeholder="nama@outlet.com"
                      leftIcon={Mail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={field.value}
                      onChangeText={field.onChange}
                      error={errors.email?.message}
                    />
                  )}
                />
              </View>

              {/* Password */}
              <View>
                <Controller
                  control={control}
                  name="password"
                  render={({ field }) => (
                    <Input
                      label="Kata Sandi"
                      placeholder="••••••••"
                      leftIcon={Lock}
                      secureTextEntry={!showPassword}
                      rightIcon={showPassword ? EyeOff : Eye}
                      onRightIconPress={() => setShowPassword(!showPassword)}
                      value={field.value}
                      onChangeText={field.onChange}
                      error={errors.password?.message}
                    />
                  )}
                />

                {formError && (
                  <Text
                    style={{
                      marginTop: 10,
                      fontSize: 12,
                      fontWeight: "600",
                      color: "#DC2626",
                    }}
                  >
                    {formError}
                  </Text>
                )}

                <Pressable
                  onPress={() => router.push("/(auth)/forgot-password")}
                  style={{ alignSelf: "flex-end", marginTop: 12 }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "700",
                      color: C.blue,
                    }}
                  >
                    Lupa Password?
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* ───────────────── FOOTER ───────────────── */}

            <View
              style={{
                marginTop: 22,
                paddingTop: 18,
              }}
            >
              {/* ───────────────── LOGIN BUTTON ───────────────── */}

              <Pressable
                onPress={handleLogin}
                disabled={loading}
                style={{
                  height: 54,
                  borderRadius: 18,
                  backgroundColor: C.blue,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  opacity: 1,
                  ...cardShadow,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "800",
                    color: "#FFFFFF",
                    letterSpacing: 0.2,
                  }}
                >
                  {loading ? "Memproses..." : "Masuk Sekarang"}
                </Text>
              </Pressable>

              {/* Version */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 18,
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
                    System Version
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: "600",
                      color: C.textSecondary,
                    }}
                  >
                    POS-PRO v2.4.0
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
                    ONLINE
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </AppContainer>
  );
}
