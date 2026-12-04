import React, { useEffect, useState } from 'react';
import { ChevronRight, PackageSearch, CheckCircle2, Clock, Search } from 'lucide-react';
import { Link } from '../lib/router';
import { findOrderById, getSavedOrders, SavedOrder } from '../lib/orders';
import { formatDateId, formatRupiah } from '../lib/format';
import { RibbonTitle } from '../components/RibbonTitle';

export function OrderPage() {
  const [invoiceQuery, setInvoiceQuery] = useState('');
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<SavedOrder | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const saved = getSavedOrders();
    setOrders(saved);
    if (saved.length > 0) setSelectedOrder(saved[0]);
  }, []);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const match = findOrderById(invoiceQuery);
    if (match) {
      setSelectedOrder(match);
      setNotFound(false);
    } else if (invoiceQuery.trim()) {
      setSelectedOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div className="container relative z-10 mx-auto w-full max-w-screen-xl px-4 md:px-8 pt-6 pb-16">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm">
          <li className="flex items-center">
            <Link href="/" className="text-[#FF0047] font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-white/60" />
          </li>
          <li className="text-white font-semibold">Cek Pesanan</li>
        </ol>
      </nav>

      <RibbonTitle
        title="Lacak Pesanan Kamu Sekarang!"
        iconNode={<PackageSearch className="w-6 h-6 lg:w-8 lg:h-8 text-white" />}
      />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Lacak Invoice */}
        <div className="lg:col-span-5 rounded-xl border-2 border-[#EC1F3E] vexa-panel p-5 sm:p-6">
          <h1 className="text-lg sm:text-xl font-extrabold text-white">Cek Status Transaksi</h1>
          <p className="text-xs sm:text-sm text-white/75 mt-1">
            Masukkan nomor invoice VexaGame untuk melihat rincian dan status pengiriman otomatis.
          </p>

          <form onSubmit={handleTrack} className="mt-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={invoiceQuery}
                onChange={(e) => setInvoiceQuery(e.target.value)}
                placeholder="Contoh: VXG-ML-882104"
                className="w-full rounded-lg bg-black/45 border border-white/20 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#EC1F3E] uppercase font-mono"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg vexa-btn-gradient font-bold text-sm text-white hover:brightness-110 cursor-pointer"
            >
              Lacak Pesanan
            </button>
          </form>

          {/* Riwayat Transaksi Terakhir */}
          <div className="mt-6 pt-5 border-t border-white/15">
            <p className="text-xs font-bold text-white/80 mb-3">
              Riwayat Transaksi Terakhir ({orders.length})
            </p>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {orders.map((ord) => (
                <button
                  key={ord.id}
                  type="button"
                  onClick={() => {
                    setInvoiceQuery(ord.id);
                    setSelectedOrder(ord);
                    setNotFound(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    selectedOrder?.id === ord.id
                      ? 'border-[#F75A0E] bg-[#EC1F3E]/25'
                      : 'border-white/15 bg-black/35 hover:border-[#EC1F3E]/70'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-white">{ord.id}</span>
                    <span className="text-[#F75A0E] font-bold tabular-nums">
                      {formatRupiah(ord.grandTotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/70 mt-1 truncate">
                    {ord.productName} · {ord.itemName}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detail Status Pesanan */}
        <div className="lg:col-span-7 rounded-xl border-2 border-[#EC1F3E] vexa-panel p-5 sm:p-6">
          {notFound ? (
            <div className="py-10 text-center">
              <p className="text-lg font-bold text-white">Invoice Tidak Ditemukan</p>
              <p className="text-xs sm:text-sm text-white/70 mt-1">
                Pastikan nomor invoice benar atau pilih salah satu transaksi dari daftar di samping.
              </p>
            </div>
          ) : selectedOrder ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                <div>
                  <p className="text-xs text-white/60">Nomor Invoice</p>
                  <h2 className="font-mono text-lg sm:text-xl font-extrabold text-white">
                    {selectedOrder.id}
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    selectedOrder.status.includes('Berhasil')
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/50'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-400/50'
                  }`}
                >
                  {selectedOrder.status.includes('Berhasil') ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Clock className="w-4 h-4" />
                  )}
                  {selectedOrder.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm tabular-nums">
                <div className="p-3 rounded-lg bg-black/35 border border-white/10">
                  <span className="text-white/60 block text-xs">Produk Game</span>
                  <span className="font-bold text-white">{selectedOrder.productName}</span>
                </div>
                <div className="p-3 rounded-lg bg-black/35 border border-white/10">
                  <span className="text-white/60 block text-xs">Target Player / Zone ID</span>
                  <span className="font-mono font-bold text-[#F75A0E]">
                    {selectedOrder.targetAccount}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-black/35 border border-white/10">
                  <span className="text-white/60 block text-xs">Item Dibeli</span>
                  <span className="font-semibold text-white">{selectedOrder.itemName}</span>
                </div>
                <div className="p-3 rounded-lg bg-black/35 border border-white/10">
                  <span className="text-white/60 block text-xs">Metode Pembayaran</span>
                  <span className="font-semibold text-white">{selectedOrder.paymentMethod}</span>
                </div>
              </div>

              <div className="rounded-xl bg-black/45 border border-white/15 p-4 space-y-2 text-xs sm:text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-white/65">Tanggal Transaksi</span>
                  <span>{formatDateId(selectedOrder.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/65">Harga Item</span>
                  <span>{formatRupiah(selectedOrder.itemPrice)}</span>
                </div>
                {selectedOrder.voucherDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Diskon Voucher</span>
                    <span>-{formatRupiah(selectedOrder.voucherDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-white/65">Biaya Admin</span>
                  <span>{formatRupiah(selectedOrder.adminFee)}</span>
                </div>
                <div className="pt-2 border-t border-white/15 flex justify-between text-base font-extrabold">
                  <span>Total Dibayar</span>
                  <span className="text-[#F75A0E]">{formatRupiah(selectedOrder.grandTotal)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/topup/${selectedOrder.productSlug}`}
                  className="px-5 py-2.5 rounded-lg vexa-btn-gradient text-xs sm:text-sm font-bold text-white hover:brightness-110"
                >
                  Beli Lagi
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
