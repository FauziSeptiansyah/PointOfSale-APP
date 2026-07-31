import React, { useState } from "react"; // 1. Tambah useState

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
  ActivityIndicator, // 2. Tambah ActivityIndicator untuk feedback loading
  Alert,             // 3. Tambah Alert untuk konfirmasi error/sukses singkat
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
// DESIGN TOKENS & SHADOWS (Tetap sesuai kode original kamu)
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
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.09,
  shadowRadius: 24,
  elevation: 7,
};

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function ForgotPassword() {
  const router = useRouter();
  
  // State management untuk input dan proses loading konfirmasi
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fungsi konfirmasi aksi kirim OTP
  const handleConfirmSendOtp = async () => {
    if (!email.trim()) {
      Alert.alert("Perhatian", "Silakan masukkan email administrator terlebih dahulu.");
      return;
    }

    // Pola regex simpel untuk validasi format email dasar
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Email Tidak Valid", "Format email yang dimasukkan keliru.");
      return;
    }

    try {
      setIsLoading(true);

      // Simulasi hit API backend selama 2 detik
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Jika berhasil, arahkan ke halaman verifikasi OTP yang kamu tuju
      router.push("/(auth)/verify-otp");
    } catch (error) {
      Alert.alert("Gagal", "Terjadi kesalahan sistem, coba lagi nanti.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View style={{ flex: 1, backgroundColor: C.pageBg }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 56 }}
        >
          {/* ───────────────── HEADER ───────────────── */}
          <View style={{ paddingHorizontal: 20, paddingTop: 58, paddingBottom: 24 }}>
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
              <ChevronLeft size={22} color={C.textPrimary} strokeWidth={2.4} />
            </Pressable>

            {/* Label */}
            <Text style={{ fontSize: 10, fontWeight: "700", color: C.textMuted, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>
              Security Access
            </Text>

            {/* Title */}
            <Text style={{ fontSize: 30, fontWeight: "800", color: C.textPrimary, letterSpacing: -0.8, lineHeight: 34, marginBottom: 10 }}>
              Reset Password
            </Text>

            {/* Description */}
            <Text style={{ fontSize: 14, fontWeight: "500", color: C.textSecondary, lineHeight: 23 }}>
              Masukkan email administrator yang terdaftar untuk menerima kode OTP dan melanjutkan proses pemulihan akun.
            </Text>
          </View>

          {/* ───────────────── MAIN CARD ───────────────── */}
          <View style={{ paddingHorizontal: 20 }}>
            <View style={[{ backgroundColor: C.cardBg, borderRadius: 28, borderWidth: 1, borderColor: C.border, overflow: "hidden" }, cardShadowLg]}>
              
              {/* Accent Strip */}
              <View style={{ height: 3, backgroundColor: C.blue, opacity: 0.55 }} />

              <View style={{ padding: 20 }}>
                {/* ───────────────── TOP INFO ───────────────── */}
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={{ width: 62, height: 62, borderRadius: 20, backgroundColor: C.blueSoft, borderWidth: 1, borderColor: C.blueBorder, alignItems: "center", justifyContent: "center" }}>
                    <Mail size={28} color={C.blue} strokeWidth={2.2} />
                  </View>

                  <View style={{ flex: 1, marginLeft: 16 }}>
                    <Text style={{ fontSize: 18, fontWeight: "800", color: C.textPrimary, letterSpacing: -0.4, marginBottom: 4 }}>
                      Email Verification
                    </Text>
                    <Text style={{ fontSize: 12, fontWeight: "500", color: C.textSecondary, lineHeight: 18 }}>
                      Verifikasi identitas administrator melalui email OTP
                    </Text>

                    {/* Badge */}
                    <View style={{ flexDirection: "row", alignItems: "center", alignSelf: "flex-start", marginTop: 10, backgroundColor: C.greenSoft, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: C.greenBorder, gap: 5 }}>
                      <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: C.green }} />
                      <Text style={{ fontSize: 9, fontWeight: "800", color: C.green, letterSpacing: 1 }}>
                        SECURE RECOVERY
                      </Text>
                    </View>
                  </View>
                </View>

                {/* ───────────────── STATUS BANNER ───────────────── */}
                <View style={{ marginTop: 18, backgroundColor: C.blueSoft, borderRadius: 14, borderWidth: 1, borderColor: C.blueBorder, paddingHorizontal: 14, paddingVertical: 12, flexDirection: "row", alignItems: "center", gap: 10 }}>
                  <ShieldCheck size={15} color={C.blue} strokeWidth={2.2} />
                  <Text style={{ flex: 1, fontSize: 12, fontWeight: "600", color: C.blue, lineHeight: 18 }}>
                    Sistem akan mengirimkan kode OTP aman untuk proses reset password administrator.
                  </Text>
                  <CheckCircle2 size={15} color={C.blue} strokeWidth={2.2} />
                </View>

                {/* ───────────────── FORM ───────────────── */}
                <View style={{ marginTop: 20 }}>
                  <Input
                    label="Email Terdaftar"
                    placeholder="nama@outlet.com"
                    leftIcon={Mail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email} // Diikat ke state
                    onChangeText={setEmail} // Set state saat diketik
                    editable={!isLoading} // Disable input jika sedang loading proses
                  />
                </View>

                {/* ───────────────── FOOTER ───────────────── */}
                <View style={{ marginTop: 22, paddingTop: 18, borderTopWidth: 1, borderTopColor: C.border }}>
                  
                  {/* Info Recovery Method */}
                  <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                    <View>
                      <Text style={{ fontSize: 9, fontWeight: "700", color: C.textLabel, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 3 }}>
                        Recovery Method
                      </Text>
                      <Text style={{ fontSize: 12, fontWeight: "600", color: C.textSecondary }}>
                        OTP Verification
                      </Text>
                    </View>

                    <View style={{ backgroundColor: C.greenSoft, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: C.greenBorder }}>
                      <Text style={{ fontSize: 9, fontWeight: "800", color: C.green, letterSpacing: 1 }}>
                        ENCRYPTED
                      </Text>
                    </View>
                  </View>

                  {/* ───────────────── CONFIRM ACTION BUTTON ───────────────── */}
                  <Pressable
                    onPress={handleConfirmSendOtp}
                    disabled={isLoading}
                    style={({ pressed }) => [
                      {
                        height: 54,
                        borderRadius: 18,
                        backgroundColor: isLoading ? C.textMuted : C.blue,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                        opacity: pressed && !isLoading ? 0.85 : 1,
                        transform: [{ scale: pressed && !isLoading ? 0.98 : 1 }],
                      },
                      cardShadow,
                    ]}
                  >
                    {isLoading ? (
                      <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                      <>
                        <Text style={{ fontSize: 14, fontWeight: "800", color: "#FFFFFF", letterSpacing: 0.2 }}>
                          Kirim Kode OTP
                        </Text>
                        <SendHorizonal size={16} color="#FFFFFF" strokeWidth={2.5} />
                      </>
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