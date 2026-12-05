import React, { useState } from "react";
import { View, Text, Pressable, TextInput, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import {
  ChevronLeft,
  Minus,
  Plus,
  Trash2,
  StickyNote,
  Banknote,
  QrCode,
  Landmark,
  Wallet,
  CreditCard,
  Layers,
  Gift,
  Users,
} from "lucide-react-native";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { useAppDispatch, useAppSelector } from "@/src/lib/redux";
import {
  incrementItem,
  decrementItem,
  removeItem,
  setItemNote,
  setSplitCount,
  redeemPoints,
  holdCart,
  clearCart,
  type PaymentMethod,
} from "@/src/core/store/slices/cart.slice";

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
  blueBorder: "rgba(47,111,209,0.15)",
  green: "#1E8F60",
  greenSoft: "#E6F5EE",
};

const cardShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 14,
  elevation: 4,
};

const AVAILABLE_POINTS_RUPIAH = 15000;

const PAYMENT_METHODS: { key: PaymentMethod; label: string; icon: any }[] = [
  { key: "cash", label: "Tunai", icon: Banknote },
  { key: "qris", label: "QRIS", icon: QrCode },
  { key: "va", label: "Virtual Account", icon: Landmark },
  { key: "ewallet", label: "E-Wallet", icon: Wallet },
  { key: "card", label: "Kartu Debit/Kredit", icon: CreditCard },
  { key: "hybrid", label: "Hybrid (Cash + Digital)", icon: Layers },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);
  const { items, taxRate, splitCount } = cart;

  const [editingNoteFor, setEditingNoteFor] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [usePoints, setUsePoints] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [cashReceived, setCashReceived] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * taxRate;
  const pointsValue = usePoints ? Math.min(AVAILABLE_POINTS_RUPIAH, subtotal + tax) : 0;
  const total = Math.max(0, subtotal + tax - pointsValue);
  const perPerson = total / splitCount;
  const cashReceivedNumber = Number(cashReceived.replace(/[^0-9]/g, "")) || 0;
  const change = method === "cash" ? Math.max(0, cashReceivedNumber - total) : 0;
  const canPay = items.length > 0 && (method !== "cash" || cashReceivedNumber >= total);

  const handlePay = () => {
    if (!canPay) return;

    const receipt = {
      id: `TRX-${Date.now()}`,
      items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.price, note: i.note })),
      subtotal,
      tax,
      pointsValue,
      splitCount,
      total,
      method,
      cashReceived: method === "cash" ? cashReceivedNumber : undefined,
      change: method === "cash" ? change : undefined,
      createdAt: new Date().toISOString(),
    };

    dispatch(clearCart());
    router.replace({
      pathname: "/(cashier)/receipt",
      params: { data: JSON.stringify(receipt) },
    } as any);
  };

  const handleHold = () => {
    dispatch(holdCart({ label: `Ditahan ${new Date().toLocaleTimeString("id-ID")}` }));
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.pageBg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />
      <AppContainer useScroll scrollPaddingBottom={180}>
        {/* Header */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 58,
            paddingBottom: 16,
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Pressable
            onPress={() => router.back()}
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: C.cardInner,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ChevronLeft size={20} color={C.textPrimary} />
          </Pressable>
          <Text style={{ fontSize: 20, fontWeight: "800", color: C.textPrimary, letterSpacing: -0.4 }}>
            Checkout
          </Text>
        </View>

        {items.length === 0 ? (
          <View style={{ paddingHorizontal: 20, paddingTop: 40, alignItems: "center" }}>
            <Text style={{ color: C.textMuted, fontSize: 13, fontWeight: "600" }}>
              Keranjang kosong
            </Text>
          </View>
        ) : (
          <>
            {/* Line items */}
            <View style={{ paddingHorizontal: 20, gap: 10 }}>
              {items.map((item) => (
                <View
                  key={item.productId}
                  style={[
                    {
                      backgroundColor: C.cardBg,
                      borderRadius: 18,
                      borderWidth: 1,
                      borderColor: C.border,
                      padding: 14,
                    },
                    cardShadow,
                  ]}
                >
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <View style={{ flex: 1, marginRight: 10 }}>
                      <Text style={{ fontSize: 14, fontWeight: "700", color: C.textPrimary }}>
                        {item.name}
                      </Text>
                      <Text style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>
                        Rp {item.price.toLocaleString("id-ID")} / item
                      </Text>
                    </View>

                    <Pressable onPress={() => dispatch(removeItem(item.productId))}>
                      <Trash2 size={16} color="#C0392B" />
                    </Pressable>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginTop: 12,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: C.cardInner,
                        borderRadius: 12,
                        gap: 14,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                      }}
                    >
                      <Pressable onPress={() => dispatch(decrementItem(item.productId))}>
                        <Minus size={14} color={C.textPrimary} />
                      </Pressable>
                      <Text style={{ fontSize: 13, fontWeight: "800", color: C.textPrimary }}>
                        {item.qty}
                      </Text>
                      <Pressable onPress={() => dispatch(incrementItem(item.productId))}>
                        <Plus size={14} color={C.textPrimary} />
                      </Pressable>
                    </View>

                    <Text style={{ fontSize: 14, fontWeight: "800", color: C.blue }}>
                      Rp {(item.price * item.qty).toLocaleString("id-ID")}
                    </Text>
                  </View>

                  {/* Note */}
                  {editingNoteFor === item.productId ? (
                    <View style={{ marginTop: 10, flexDirection: "row", gap: 8 }}>
                      <TextInput
                        value={noteDraft}
                        onChangeText={setNoteDraft}
                        placeholder="Contoh: less sugar, no ice"
                        placeholderTextColor={C.textMuted}
                        autoFocus
                        style={{
                          flex: 1,
                          backgroundColor: C.cardInner,
                          borderRadius: 10,
                          paddingHorizontal: 12,
                          paddingVertical: 8,
                          fontSize: 12,
                          color: C.textPrimary,
                        }}
                        onSubmitEditing={() => {
                          dispatch(setItemNote({ productId: item.productId, note: noteDraft }));
                          setEditingNoteFor(null);
                        }}
                      />
                      <Pressable
                        onPress={() => {
                          dispatch(setItemNote({ productId: item.productId, note: noteDraft }));
                          setEditingNoteFor(null);
                        }}
                        style={{ justifyContent: "center" }}
                      >
                        <Text style={{ fontSize: 12, fontWeight: "700", color: C.blue }}>Simpan</Text>
                      </Pressable>
                    </View>
                  ) : (
                    <Pressable
                      onPress={() => {
                        setEditingNoteFor(item.productId);
                        setNoteDraft(item.note ?? "");
                      }}
                      style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 10 }}
                    >
                      <StickyNote size={12} color={C.textMuted} />
                      <Text style={{ fontSize: 11, color: C.textMuted, fontWeight: "600" }}>
                        {item.note ? item.note : "Tambah catatan"}
                      </Text>
                    </Pressable>
                  )}
                </View>
              ))}
            </View>

            {/* Split bill */}
            <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
              <SectionTitle icon={Users} label="Split Bill" />
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Pressable
                  onPress={() => dispatch(setSplitCount(splitCount - 1))}
                  style={stepperBtnStyle}
                >
                  <Minus size={14} color={C.textPrimary} />
                </Pressable>
                <Text style={{ fontSize: 14, fontWeight: "800", color: C.textPrimary, minWidth: 90, textAlign: "center" }}>
                  {splitCount} orang
                </Text>
                <Pressable
                  onPress={() => dispatch(setSplitCount(splitCount + 1))}
                  style={stepperBtnStyle}
                >
                  <Plus size={14} color={C.textPrimary} />
                </Pressable>
                {splitCount > 1 && (
                  <Text style={{ fontSize: 12, color: C.textSecondary, marginLeft: 8 }}>
                    ≈ Rp {perPerson.toLocaleString("id-ID", { maximumFractionDigits: 0 })} / orang
                  </Text>
                )}
              </View>
            </View>

            {/* Loyalty points */}
            <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
              <SectionTitle icon={Gift} label="Poin Loyalty" />
              <Pressable
                onPress={() => {
                  const next = !usePoints;
                  setUsePoints(next);
                  dispatch(redeemPoints(next ? AVAILABLE_POINTS_RUPIAH : 0));
                }}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: usePoints ? C.greenSoft : C.cardInner,
                  borderRadius: 14,
                  padding: 14,
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: "700", color: C.textPrimary }}>
                  Gunakan poin (tersedia Rp {AVAILABLE_POINTS_RUPIAH.toLocaleString("id-ID")})
                </Text>
                <View
                  style={{
                    width: 40,
                    height: 24,
                    borderRadius: 99,
                    backgroundColor: usePoints ? C.green : "#D1D1D6",
                    padding: 2,
                    justifyContent: "center",
                  }}
                >
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 99,
                      backgroundColor: "#FFFFFF",
                      alignSelf: usePoints ? "flex-end" : "flex-start",
                    }}
                  />
                </View>
              </Pressable>
            </View>

            {/* Payment method */}
            <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
              <SectionTitle icon={Wallet} label="Metode Pembayaran" />
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                {PAYMENT_METHODS.map((pm) => {
                  const isActive = method === pm.key;
                  return (
                    <Pressable
                      key={pm.key}
                      onPress={() => setMethod(pm.key)}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        borderRadius: 12,
                        backgroundColor: isActive ? C.blue : C.cardInner,
                        borderWidth: 1,
                        borderColor: isActive ? C.blue : C.border,
                      }}
                    >
                      <pm.icon size={14} color={isActive ? "#FFFFFF" : C.textSecondary} />
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: "700",
                          color: isActive ? "#FFFFFF" : C.textSecondary,
                        }}
                      >
                        {pm.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {method === "cash" && (
                <View style={{ marginTop: 14 }}>
                  <TextInput
                    value={cashReceived}
                    onChangeText={setCashReceived}
                    placeholder="Uang diterima (Rp)"
                    placeholderTextColor={C.textMuted}
                    keyboardType="numeric"
                    style={{
                      backgroundColor: C.cardInner,
                      borderRadius: 12,
                      paddingHorizontal: 14,
                      paddingVertical: 12,
                      fontSize: 14,
                      fontWeight: "700",
                      color: C.textPrimary,
                    }}
                  />
                  {cashReceivedNumber > 0 && (
                    <Text style={{ fontSize: 12, color: C.textSecondary, marginTop: 8 }}>
                      Kembalian: Rp {change.toLocaleString("id-ID")}
                    </Text>
                  )}
                </View>
              )}
            </View>

            {/* Summary */}
            <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
              <View style={[{ backgroundColor: C.cardInner, borderRadius: 18, padding: 16, gap: 8 }]}>
                <SummaryRow label="Subtotal" value={subtotal} />
                <SummaryRow label={`Pajak (${(taxRate * 100).toFixed(0)}%)`} value={tax} />
                {pointsValue > 0 && <SummaryRow label="Poin digunakan" value={-pointsValue} />}
                <View style={{ height: 1, backgroundColor: C.border, marginVertical: 4 }} />
                <SummaryRow label="Total" value={total} bold />
              </View>
            </View>
          </>
        )}
      </AppContainer>

      {/* Bottom actions */}
      {items.length > 0 && (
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
            flexDirection: "row",
            gap: 10,
          }}
        >
          <Pressable
            onPress={handleHold}
            style={{
              paddingHorizontal: 18,
              paddingVertical: 16,
              borderRadius: 16,
              backgroundColor: C.cardInner,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: "700", color: C.textSecondary }}>Tahan</Text>
          </Pressable>

          <Pressable
            onPress={handlePay}
            disabled={!canPay}
            style={{
              flex: 1,
              paddingVertical: 16,
              borderRadius: 16,
              backgroundColor: canPay ? C.blue : "#B9CBEA",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: "800", color: "#FFFFFF" }}>
              Bayar Rp {total.toLocaleString("id-ID")}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const stepperBtnStyle = {
  width: 34,
  height: 34,
  borderRadius: 11,
  backgroundColor: C.cardInner,
  alignItems: "center" as const,
  justifyContent: "center" as const,
};

const SectionTitle = ({ icon: Icon, label }: { icon: any; label: string }) => (
  <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 }}>
    <Icon size={14} color={C.textSecondary} />
    <Text
      style={{
        fontSize: 11,
        fontWeight: "700",
        color: C.textMuted,
        letterSpacing: 1.2,
        textTransform: "uppercase",
      }}
    >
      {label}
    </Text>
  </View>
);

const SummaryRow = ({ label, value, bold }: { label: string; value: number; bold?: boolean }) => (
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
      {value < 0 ? "-" : ""}Rp {Math.abs(value).toLocaleString("id-ID", { maximumFractionDigits: 0 })}
    </Text>
  </View>
);
