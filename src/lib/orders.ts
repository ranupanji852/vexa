export interface SavedOrder {
  id: string;
  productName: string;
  productSlug: string;
  targetAccount: string;
  itemName: string;
  itemPrice: number;
  voucherDiscount: number;
  paymentMethod: string;
  adminFee: number;
  grandTotal: number;
  whatsapp: string;
  email: string;
  status: 'Menunggu Pembayaran' | 'Berhasil · Terkirim Instan';
  createdAt: string;
}

const STORAGE_KEY = 'vexagame_orders_v1';

const SEED_ORDERS: SavedOrder[] = [
  {
    id: 'VXG-ML-882104',
    productName: 'Mobile Legends',
    productSlug: 'mobile-legends',
    targetAccount: '123456789 (2145)',
    itemName: 'Weekly Diamond Pass',
    itemPrice: 31150,
    voucherDiscount: 0,
    paymentMethod: 'QRIS',
    adminFee: 219,
    grandTotal: 31369,
    whatsapp: '081234567890',
    email: 'gamer@vexagame.com',
    status: 'Berhasil · Terkirim Instan',
    createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
  },
  {
    id: 'VXG-FF-519032',
    productName: 'Free Fire',
    productSlug: 'free-fire',
    targetAccount: '1948273615',
    itemName: '140 Diamonds',
    itemPrice: 17490,
    voucherDiscount: 2000,
    paymentMethod: 'DANA',
    adminFee: 256,
    grandTotal: 15746,
    whatsapp: '081234567890',
    email: '',
    status: 'Berhasil · Terkirim Instan',
    createdAt: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
  },
];

export function getSavedOrders(): SavedOrder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_ORDERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_ORDERS;
  } catch {
    return SEED_ORDERS;
  }
}

export function saveOrder(order: SavedOrder): void {
  try {
    const current = getSavedOrders().filter((o) => o.id !== order.id);
    const updated = [order, ...current].slice(0, 20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
}

export function findOrderById(invoiceId: string): SavedOrder | null {
  const cleaned = invoiceId.trim().toUpperCase();
  if (!cleaned) return null;
  return getSavedOrders().find((o) => o.id.toUpperCase() === cleaned) || null;
}
