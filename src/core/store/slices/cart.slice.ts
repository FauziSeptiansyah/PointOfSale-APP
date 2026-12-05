import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type PaymentMethod = 'cash' | 'qris' | 'va' | 'ewallet' | 'card' | 'points' | 'hybrid';

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  qty: number;
  note?: string;
}

export interface HeldOrder {
  id: string;
  label: string;
  items: CartItem[];
  heldAt: string;
}

export interface CartState {
  items: CartItem[];
  tableId: string | null;
  taxRate: number;
  pointsRedeemed: number;
  splitCount: number;
  held: HeldOrder[];
}

const initialState: CartState = {
  items: [],
  tableId: null,
  taxRate: 0.1,
  pointsRedeemed: 0,
  splitCount: 1,
  held: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<{ productId: number; name: string; price: number }>) => {
      const existing = state.items.find((item) => item.productId === action.payload.productId);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },
    incrementItem: (state, action: PayloadAction<number>) => {
      const item = state.items.find((i) => i.productId === action.payload);
      if (item) item.qty += 1;
    },
    decrementItem: (state, action: PayloadAction<number>) => {
      const item = state.items.find((i) => i.productId === action.payload);
      if (!item) return;
      item.qty -= 1;
      if (item.qty <= 0) {
        state.items = state.items.filter((i) => i.productId !== action.payload);
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.productId !== action.payload);
    },
    setItemNote: (state, action: PayloadAction<{ productId: number; note: string }>) => {
      const item = state.items.find((i) => i.productId === action.payload.productId);
      if (item) item.note = action.payload.note;
    },
    setTableId: (state, action: PayloadAction<string | null>) => {
      state.tableId = action.payload;
    },
    setSplitCount: (state, action: PayloadAction<number>) => {
      state.splitCount = Math.max(1, action.payload);
    },
    redeemPoints: (state, action: PayloadAction<number>) => {
      state.pointsRedeemed = Math.max(0, action.payload);
    },
    holdCart: (state, action: PayloadAction<{ label: string }>) => {
      if (state.items.length === 0) return;
      state.held.push({
        id: `held-${Date.now()}`,
        label: action.payload.label,
        items: state.items,
        heldAt: new Date().toISOString(),
      });
      state.items = [];
      state.pointsRedeemed = 0;
      state.splitCount = 1;
    },
    resumeHeldOrder: (state, action: PayloadAction<string>) => {
      const held = state.held.find((h) => h.id === action.payload);
      if (!held) return;
      state.items = held.items;
      state.held = state.held.filter((h) => h.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
      state.tableId = null;
      state.pointsRedeemed = 0;
      state.splitCount = 1;
    },
  },
});

export const {
  addItem,
  incrementItem,
  decrementItem,
  removeItem,
  setItemNote,
  setTableId,
  setSplitCount,
  redeemPoints,
  holdCart,
  resumeHeldOrder,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
