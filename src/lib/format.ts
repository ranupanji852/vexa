export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  return 'Rp ' + rounded.toLocaleString('id-ID');
}

export interface PaymentMethod {
  id: number;
  code: string;
  account_name: string;
  min_trx: number;
  admin_fee: number;
  admin_type: 'percentage' | 'nominal' | string;
  category: string;
  ordering: number;
  picture_url: string;
  description?: string | null;
}

export function calculateAdminFee(subtotal: number, method: PaymentMethod | null): number {
  if (!method || subtotal <= 0) return 0;
  if (method.admin_type === 'percentage') {
    return Math.ceil((subtotal * method.admin_fee) / 100);
  }
  return Math.round(method.admin_fee);
}

export function formatAdminBadge(method: PaymentMethod): string {
  if (method.admin_fee <= 0) return 'Gratis Admin';
  if (method.admin_type === 'percentage') {
    return `Biaya +${method.admin_fee}%`;
  }
  return `Biaya +${formatRupiah(method.admin_fee)}`;
}

export function formatDateId(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
