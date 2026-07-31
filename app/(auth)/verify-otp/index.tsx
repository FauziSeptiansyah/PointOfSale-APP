import React, { useRef, useState, useEffect } from "react"; // 1. Ditambahkan useEffect untuk timer

import {
  View,
  Text,
  TextInput,
  Pressable,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator, // 2. Ditambahkan untuk feedback loading
  Alert,             // 3. Ditambahkan untuk pop-up konfirmasi/notifikasi
} from "react-native";

import { useRouter } from "expo-router";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

import {
  ShieldCheck,
  ChevronLeft,
  MailCheck,
  RefreshCcw,
  CheckCircle2,
  Lock,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS & SHADOWS (Konsisten dengan token kamu)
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
// SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function VerifyOtp() {
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);       // State loading saat konfirmasi
  const [timer, setTimer] = useState(102);                 // 102 detik = 01:42 sesuai UI awal
  const [isResending, setIsResending] = useState(false);   // State loading saat kirim ulang

  const inputRefs = useRef<Array<TextInput | null>>([]);

  // Mengatur hitung mundur timer OTP secara otomatis
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Format detik menjadi string format waktu (MM:SS)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleChange = (value: string, index: number) => {
    const clean = value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[index] = clean;
    setOtp(newOtp);

    // Otomatis pindah fokus ke kanan jika angka terisi
    if (clean && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (key: string, index: number) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Fungsi konfirmasi verifikasi OTP ke API
  const handleConfirmVerification = async () => {
    const completeOtp = otp.join("");

    // Validasi apakah 4 digit sudah terisi penuh
    if (completeOtp.length < 4) {
      Alert.alert("Verifikasi Gagal", "Silakan masukkan 4 digit kode OTP secara lengkap.");
      return;
    }

    try {
      setIsLoading(true);

      // Simulasi verifikasi token ke backend API selama 2 detik
      await new Promise((resolve) => setTimeout(resolve, 2000));

      Alert.alert("Sukses", "Akun berhasil diverifikasi! Silakan buat password baru.", [
        {
          text: "Lanjut",
          onPress: () => router.replace("/(auth)/login"), // Sesuai dengan rute login/reset kamu
        },
      ]);
    } catch (error) {
      Alert.alert("Gagal", "Kode OTP salah atau sudah kadaluarsa.");
    } finally {
      setIsLoading(false);
    }
  };

  // Fungsi kirim ulang kode OTP
  const handleResendOtp = async () => {
    if (timer > 0) {
      Alert.alert("Tunggu", `Anda baru bisa mengirim ulang kode setelah waktu tunggu habis.`);
      return;
    }

    try {
      setIsResending(true);
      
      // Simulasi kirim ulang OTP via API
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      Alert.alert("Berhasil", "Kode OTP baru telah dikirim ke email Anda.");
      setTimer(120); // Reset timer kembali ke 2 menit (120 detik)
    } catch (error) {
      Alert.alert("Gagal", "Gagal mengirim ulang OTP, coba lagi.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, backgroundColor: C.pageBg }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
        >
          {/* ───────────────── HEADER ───────────────── */}
          <View style={{ paddingHorizontal: 20, paddingTop: 58 }}>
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
              <ChevronLeft size={22} color={C.textPrimary} strokeWidth={2.5} />
            </Pressable>

            {/* Label */}
            <Text style={{ fontSize: 10, fontWeight: "700", color: C.textMuted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
              Authentication
            </Text>

            {/* Title */}
            <Text style={{ fontSize: 28, fontWeight: "800", color: C.textPrimary, letterSpacing: -0.7, lineHeight: 32 }}>
              Verifikasi OTP
            </Text>

            {/* Desc */}
            <Text style={{ marginTop: 10, fontSize: 14, fontWeight: "500", color: C.textSecondary, lineHeight: 24 }}>
              Masukkan 4 digit kode OTP yang telah dikirim ke email administrator Anda.
            </Text>
          </View>

          {/* ───────────────── MAIN CARD ───────────────── */}
          <View style={{ paddingHorizontal: 20, marginTop: 28 }}>
            <View style={[{ backgroundColor: C.cardBg, borderRadius: 24, borderWidth: 1, borderColor: C.border, overflow: "hidden" }, cardShadowLg]}>
              
              {/* Accent */}
              <View style={{ height: 3, backgroundColor: C.blue, opacity: 0.55 }} />

              <View style={{ padding: 20 }}>
                {/* ───────────────── ICON HEADER ───────────────── */}
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={{ width: 58, height: 58, borderRadius: 18, backgroundColor: C.blueSoft, borderWidth: 1, borderColor: C.blueBorder, alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <MailCheck size={24} color={C.blue} strokeWidth={2.2} />
                  </View>

                  <View style={{ flex: 1, marginLeft: 16 }}>
                    <Text style={{ fontSize: 17, fontWeight: "800", color: C.textPrimary, letterSpacing: -0.3, marginBottom: 4 }}>
                      OTP Verification
                    </Text>
                    <Text style={{ fontSize: 12, fontWeight: "500", color: C.textSecondary, lineHeight: 18 }}>
                      Validasi keamanan akun administrator
                    </Text>
                  </View>

                  {/* Badge */}
                  <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: C.greenSoft, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: C.greenBorder, gap: 5 }}>
                    <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: C.green }} />
                    <Text style={{ fontSize: 9, fontWeight: "800", color: C.green, letterSpacing: 1 }}>
                      SECURE
                    </Text>
                  </View>
                </View>

                {/* ───────────────── STATUS BANNER ───────────────── */}
                <View style={{ marginTop: 18, backgroundColor: C.blueSoft, borderRadius: 14, borderWidth: 1, borderColor: C.blueBorder, paddingHorizontal: 14, paddingVertical: 12, flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <ShieldCheck size={15} color={C.blue} strokeWidth={2.2} />
                  <Text style={{ flex: 1, fontSize: 12, fontWeight: "600", color: C.blue, lineHeight: 18 }}>
                    Kode verifikasi dikirim secara terenkripsi dan hanya berlaku selama beberapa menit.
                  </Text>
                  <CheckCircle2 size={15} color={C.blue} strokeWidth={2.2} />
                </View>

                {/* ───────────────── OTP SECTION ───────────────── */}
                <View style={{ marginTop: 22 }}>
                  <Text style={{ fontSize: 10, fontWeight: "800", color: C.textLabel, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 14 }}>
                    Verification Code
                  </Text>

                  {/* OTP Row */}
                  <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
                    {[0, 1, 2, 3].map((i) => (
                      <View key={i} style={[{ flex: 1, height: 74, borderRadius: 20, backgroundColor: C.cardInner, borderWidth: 1, borderColor: otp[i] ? C.blue : C.border, alignItems: "center", justifyContent: "center" }, cardShadow]}>
                        <TextInput
                          ref={(el) => { inputRefs.current[i] = el; }}
                          value={otp[i]}
                          onChangeText={(v) => handleChange(v, i)}
                          onKeyPress={({ nativeEvent }) => handleBackspace(nativeEvent.key, i)}
                          maxLength={1}
                          keyboardType="number-pad"
                          textAlign="center"
                          selectionColor={C.blue}
                          editable={!isLoading}
                          style={{ width: "100%", height: "100%", fontSize: 28, fontWeight: "800", color: C.textPrimary }}
                        />
                      </View>
                    ))}
                  </View>
                </View>

                {/* ───────────────── FOOTER ───────────────── */}
                <View style={{ marginTop: 22, paddingTop: 18, borderTopWidth: 1, borderTopColor: C.border }}>
                  
                  {/* Resend Action */}
                  <Pressable
                    onPress={handleResendOtp}
                    disabled={timer > 0 || isResending}
                    style={({ pressed }) => ({
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 7,
                      opacity: (timer > 0 || isResending) ? 0.4 : pressed ? 0.75 : 1,
                    })}
                  >
                    {isResending ? (
                      <ActivityIndicator size="small" color={C.blue} />
                    ) : (
                      <>
                        <RefreshCcw size={14} color={timer > 0 ? C.textMuted : C.blue} strokeWidth={2.4} />
                        <Text style={{ fontSize: 12, fontWeight: "700", color: timer > 0 ? C.textMuted : C.blue }}>
                          Kirim Ulang Kode OTP
                        </Text>
                      </>
                    )}
                  </Pressable>

                  {/* Dynamic Timer */}
                  <Text style={{ textAlign: "center", marginTop: 10, fontSize: 11, fontWeight: "500", color: C.textMuted }}>
                    {timer > 0 ? `Kode akan kadaluarsa dalam ${formatTime(timer)}` : "Kode sudah kadaluarsa. Silakan kirim ulang."}
                  </Text>

                  {/* ───────────────── CONFIRM ACTION BUTTON ───────────────── */}
                  <Pressable
                    onPress={handleConfirmVerification}
                    disabled={isLoading}
                    style={({ pressed }) => [
                      {
                        marginTop: 22,
                        height: 56,
                        borderRadius: 18,
                        backgroundColor: isLoading ? C.textMuted : C.blue,
                        borderWidth: 1,
                        borderColor: isLoading ? C.border : C.blue,
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "row",
                        gap: 10,
                        opacity: pressed && !isLoading ? 0.9 : 1,
                        transform: [{ scale: pressed && !isLoading ? 0.98 : 1 }]
                      },
                      cardShadowLg,
                    ]}
                  >
                    {isLoading ? (
                      <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                      <>
                        <Text style={{ fontSize: 14, fontWeight: "800", color: "#FFFFFF", letterSpacing: 0.2 }}>
                          Verifikasi & Lanjut
                        </Text>
                        <Lock size={16} color="#FFFFFF" strokeWidth={2.5} />
                      </>
                    )}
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