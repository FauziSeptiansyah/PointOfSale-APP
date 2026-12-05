import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StatusBar } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import QRCode from "react-native-qrcode-svg";
import {
  CheckCircle2,
  Printer,
  Send,
  FileDown,
  Home,
} from "lucide-react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";

const C = {
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardInner: "#F8F8F8",
  textPrimary: "#1C1C1E",
  textSecondary: "#6B6B6B",
  textMuted: "#ADADAD",
  border: "rgba(0,0,0,0.07)",
  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  green: "#1E8F60",
  greenSoft: "#E6F5EE",
};

interface ReceiptItem {
  name: string;
  qty: number;
  price: number;
  note?: string;
}

interface ReceiptData {
  id: string;
  items: ReceiptItem[];
  subtotal: number;
  tax: number;
  pointsValue: number;
  splitCount: number;
  total: number;
  method: string;
  cashReceived?: number;
  change?: number;
  createdAt: string;
}

const METHOD_LABEL: Record<string, string> = {
  cash: "Tunai",
  qris: "QRIS",
  va: "Virtual Account",
  ewallet: "E-Wallet",
  card: "Kartu Debit/Kredit",
  hybrid: "Hybrid (Cash + Digital)",
};

export default function ReceiptScreen() {
  const router = useRouter();
  const { data } = useLocalSearchParams<{ data: string }>();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const receipt: ReceiptData | null = useMemo(() => {
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }, [data]);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 2500);
  };

  if (!receipt) {
    return (
      <AppContainer>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: C.textMuted }}>Struk tidak ditemukan</Text>
        </View>
      </AppContainer>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: C.pageBg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />
      <AppContainer useScroll scrollPaddingBottom={140}>
        {/* Success header */}
        <View style={{ alignItems: "center", paddingTop: 48, paddingHorizontal: 20 }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              backgroundColor: C.greenSoft,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <CheckCircle2 size={30} color={C.green} strokeWidth={2.2} />
          </View>
          <Text style={{ fontSize: 20, fontWeight: "800", color: C.textPrimary }}>
            Pembayaran Berhasil
          </Text>
          <Text style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>{receipt.id}</Text>
        </View>

        {/* QR reference */}
        <View style={{ alignItems: "center", marginTop: 20 }}>
          <View
            style={{
              padding: 14,
              backgroundColor: C.cardBg,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: C.border,
            }}
          >
            <QRCode value={receipt.id} size={120} color={C.textPrimary} backgroundColor="#FFFFFF" />
          </View>
          <Text style={{ fontSize: 10, color: C.textMuted, marginTop: 8, letterSpacing: 0.5 }}>
            Kode referensi struk
          </Text>
        </View>

        {/* Items */}
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <View
            style={{
              backgroundColor: C.cardInner,
              borderRadius: 18,
              padding: 16,
              gap: 10,
            }}
          >
            {receipt.items.map((item, idx) => (
              <View key={idx}>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={{ fontSize: 13, fontWeight: "700", color: C.textPrimary, flex: 1 }}>
                    {item.qty}x {item.name}
                  </Text>
                  <Text style={{ fontSize: 13, fontWeight: "700", color: C.textPrimary }}>
                    Rp {(item.price * item.qty).toLocaleString("id-ID")}
                  </Text>
                </View>
                {item.note ? (
                  <Text style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>“{item.note}”</Text>
                ) : null}
              </View>
            ))}

            <View style={{ height: 1, backgroundColor: C.border, marginVertical: 4 }} />

            <Row label="Subtotal" value={receipt.subtotal} />
            <Row label="Pajak" value={receipt.tax} />
            {receipt.pointsValue > 0 && <Row label="Poin digunakan" value={-receipt.pointsValue} />}
            {receipt.splitCount > 1 && (
              <Row
                label={`Split ${receipt.splitCount} orang`}
                value={receipt.total / receipt.splitCount}
                suffix=" / orang"
              />
            )}
            <View style={{ height: 1, backgroundColor: C.border, marginVertical: 4 }} />
            <Row label="Total" value={receipt.total} bold />
            <Row label="Metode" value={undefined} text={METHOD_LABEL[receipt.method] ?? receipt.method} />
            {receipt.method === "cash" && receipt.cashReceived !== undefined && (
              <>
                <Row label="Uang diterima" value={receipt.cashReceived} />
                <Row label="Kembalian" value={receipt.change ?? 0} />
              </>
            )}
          </View>
        </View>

        {/* Document actions */}
        <View style={{ paddingHorizontal: 20, marginTop: 20, gap: 10 }}>
          <ActionRow
            icon={Printer}
            label="Cetak via Bluetooth Printer"
            onPress={() => showStatus("Mencari printer Bluetooth di sekitar...")}
          />
          <ActionRow
            icon={Send}
            label="Kirim Struk via WhatsApp / Email"
            onPress={() => showStatus("Struk terkirim (simulasi)")}
          />
          <ActionRow
            icon={FileDown}
            label="Download Invoice PDF"
            onPress={() => showStatus("Invoice PDF sedang disiapkan...")}
          />
        </View>

        {statusMessage && (
          <View style={{ paddingHorizontal: 20, marginTop: 12 }}>
            <View style={{ backgroundColor: C.blueSoft, borderRadius: 12, padding: 12 }}>
              <Text style={{ fontSize: 12, color: C.blue, fontWeight: "600", textAlign: "center" }}>
                {statusMessage}
              </Text>
            </View>
          </View>
        )}
      </AppContainer>

      {/* Bottom action */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: 20,
          backgroundColor: C.pageBg,
          borderTopWidth: 1,
          borderTopColor: C.border,
        }}
      >
        <Pressable
          onPress={() => router.replace("/(cashier)/pos")}
          style={{
            flexDirection: "row",
            gap: 8,
            paddingVertical: 16,
            borderRadius: 16,
            backgroundColor: C.blue,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Home size={16} color="#FFFFFF" />
          <Text style={{ fontSize: 14, fontWeight: "800", color: "#FFFFFF" }}>Transaksi Baru</Text>
        </Pressable>
      </View>
    </View>
  );
}

const Row = ({
  label,
  value,
  bold,
  text,
  suffix,
}: {
  label: string;
  value?: number;
  bold?: boolean;
  text?: string;
  suffix?: string;
}) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
    <Text
      style={{
        fontSize: bold ? 14 : 12,
        fontWeight: bold ? "800" : "600",
        color: bold ? C.textPrimary : C.textSecondary,
      }}
    >
      {label}
    </Text>
    <Text
      style={{
        fontSize: bold ? 16 : 12,
        fontWeight: bold ? "800" : "600",
        color: bold ? C.blue : C.textSecondary,
      }}
    >
      {text
        ? text
        : `${(value ?? 0) < 0 ? "-" : ""}Rp ${Math.abs(value ?? 0).toLocaleString("id-ID", {
            maximumFractionDigits: 0,
          })}${suffix ?? ""}`}
    </Text>
  </View>
);

const ActionRow = ({ icon: Icon, label, onPress }: { icon: any; label: string; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    style={{
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      backgroundColor: C.cardBg,
      borderWidth: 1,
      borderColor: C.border,
      borderRadius: 16,
      padding: 14,
    }}
  >
    <View
      style={{
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: C.blueSoft,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={16} color={C.blue} />
    </View>
    <Text style={{ fontSize: 13, fontWeight: "700", color: C.textPrimary, flex: 1 }}>{label}</Text>
  </Pressable>
);
