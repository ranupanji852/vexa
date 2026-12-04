import React from 'react';
import { AlertTriangle, Home, RefreshCw, Gamepad2 } from 'lucide-react';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <div className="container relative z-10 mx-auto max-w-screen-md px-4 py-16 sm:py-24 text-center">
      <div className="rounded-2xl border-2 border-[#EC1F3E] vexa-panel p-8 sm:p-12">
        <p className="font-mono text-6xl sm:text-7xl font-extrabold vexa-text-gradient tabular-nums">
          404
        </p>
        <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-white/75 max-w-md mx-auto leading-relaxed">
          Maaf, halaman yang kamu cari sudah dipindahkan, dihapus, atau alamat URL yang dimasukkan
          tidak sesuai.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl vexa-btn-gradient font-bold text-sm text-white hover:brightness-110 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/topup/mobile-legends"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-glassy hover-glassy border border-[#EC1F3E] font-bold text-sm text-white"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Top Up Mobile Legends</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ErrorPage({
  title = 'Terjadi Kesalahan Sistem',
  message = 'Sistem sedang mengalami gangguan sementara atau koneksi terputus. Silakan muat ulang halaman atau kembali ke beranda.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="container relative z-10 mx-auto max-w-screen-md px-4 py-16 sm:py-24 text-center">
      <div className="rounded-2xl border-2 border-[#EC1F3E] vexa-panel p-8 sm:p-12">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#EC1F3E]/20 border-2 border-[#EC1F3E] flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8 text-[#F75A0E]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{title}</h1>
        <p className="mt-3 text-xs sm:text-sm text-white/75 max-w-md mx-auto leading-relaxed">
          {message}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => (onRetry ? onRetry() : window.location.reload())}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl vexa-btn-gradient font-bold text-sm text-white hover:brightness-110 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Muat Ulang Halaman</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-glassy hover-glassy border border-[#EC1F3E] font-bold text-sm text-white"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
