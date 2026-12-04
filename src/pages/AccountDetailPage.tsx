import React, { useEffect, useMemo, useState } from 'react';
import {
  Star,
  ShieldCheck,
  ChevronRight,
  Ticket,
  CheckCircle2,
  AlertCircle,
  QrCode,
  CreditCard,
  Store,
  Trophy,
  Sparkles,
  MessageCircle,
  Maximize2,
  X,
  Copy,
  Check,
} from 'lucide-react';
import {
  AccountGameKey,
  getAccountBySlug,
  getAccountPageMeta,
  getAccountsByGame,
} from '../data/catalog';
import { TOPUP_DATA } from '../data/topupData';
import { Link } from '../lib/router';
import {
  calculateAdminFee,
  formatAdminBadge,
  formatRupiah,
  PaymentMethod,
} from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { RibbonTitle } from '../components/RibbonTitle';
import { saveOrder } from '../lib/orders';

const GAME_NAMES: Record<AccountGameKey, string> = {
  'mobile-legends': 'Mobile Legends',
  'free-fire': 'Free Fire',
  'e-football': 'eFootball',
  roblox: 'Roblox',
  'point-blank': 'Point Blank',
  'pubg-mobile': 'PUBG Mobile',
};

const PROMO_CODES: Record<string, { label: string; type: 'nominal' | 'percent'; value: number }> = {
  VEXAMURAH: { label: 'Diskon Rp 2.000', type: 'nominal', value: 2000 },
  HEMATML: { label: 'Diskon Rp 3.000', type: 'nominal', value: 3000 },
  HEMATFF: { label: 'Diskon Rp 2.500', type: 'nominal', value: 2500 },
  VEXA5: { label: 'Potongan 5% (maks Rp 10.000)', type: 'percent', value: 5 },
};

const RATING_BREAKDOWN = [
  { star: 5, pct: '92%' },
  { star: 4, pct: '5%' },
  { star: 3, pct: '2%' },
  { star: 2, pct: '1%' },
  { star: 1, pct: '0%' },
];

function FormRibbon({ title }: { title: string }) {
  return (
    <div
      className="rounded-md flex items-center bg-no-repeat bg-[length:100%_100%] bg-right-top w-[calc(100%+36px)] lg:w-[calc(100%+48px)] h-11 lg:h-12 pl-5 lg:pl-10 mb-5 relative -left-7 lg:-left-12"
      style={{ backgroundImage: 'url(https://vexagame.com/ribbon-banner.webp)' }}
    >
      <p className="font-extrabold text-sm lg:text-base text-white">{title}</p>
    </div>
  );
}

export function AccountDetailPage({
  game,
  accountSlug,
}: {
  game: AccountGameKey;
  accountSlug: string;
}) {
  const account = useMemo(() => getAccountBySlug(game, accountSlug), [game, accountSlug]);
  const pageMeta = useMemo(() => getAccountPageMeta(game), [game]);
  const recommendations = useMemo(
    () => getAccountsByGame(game).filter((a) => a.slug !== account?.slug).slice(0, 4),
    [game, account?.slug]
  );

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [fullscreenGallery, setFullscreenGallery] = useState(false);

  const paymentMethods = TOPUP_DATA.paymentMethods as PaymentMethod[];
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(paymentMethods[0]);
  const [openPaymentGroup, setOpenPaymentGroup] = useState<string>('ALL');

  const [voucherInput, setVoucherInput] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);
  const [voucherMsg, setVoucherMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [formError, setFormError] = useState('');

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [simulatedPaid, setSimulatedPaid] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [invoiceId, setInvoiceId] = useState('');

  useEffect(() => {
    setActivePhotoIdx(0);
    setFullscreenGallery(false);
    setFormError('');
    setCheckoutModalOpen(false);
    setSimulatedPaid(false);
  }, [game, accountSlug]);

  const photos = useMemo(() => {
    if (!account) return [];
    const arr = (account.picture || []).map((p) => p.url).filter(Boolean);
    if (arr.length > 0) return arr;
    return account.picture_url ? [account.picture_url] : [];
  }, [account]);

  const groupedPayments = useMemo(() => {
    const groups: Record<string, PaymentMethod[]> = {};
    for (const pm of paymentMethods) {
      if (!groups[pm.category]) groups[pm.category] = [];
      groups[pm.category].push(pm);
    }
    return groups;
  }, [paymentMethods]);

  const basePrice = account?.total_price_raw || 0;

  const voucherDiscount = useMemo(() => {
    if (!appliedVoucher || basePrice <= 0) return 0;
    const rule = PROMO_CODES[appliedVoucher];
    if (!rule) return 0;
    if (rule.type === 'nominal') return Math.min(rule.value, Math.max(0, basePrice - 1000));
    return Math.min(10000, Math.floor((basePrice * rule.value) / 100));
  }, [appliedVoucher, basePrice]);

  const subtotalAfterVoucher = Math.max(0, basePrice - voucherDiscount);
  const adminFee = calculateAdminFee(subtotalAfterVoucher, selectedPayment);
  const grandTotal = subtotalAfterVoucher + adminFee;

  if (!account) {
    return (
      <div className="container mx-auto max-w-screen-md px-4 py-20 text-center">
        <div className="vexa-panel rounded-2xl border-2 border-[#EC1F3E] p-8">
          <h1 className="text-2xl font-bold mb-2">Akun Tidak Ditemukan</h1>
          <p className="text-sm text-white/75 mb-6">
            Akun dengan slug &ldquo;{accountSlug}&rdquo; mungkin sudah terjual atau tidak tersedia.
          </p>
          <Link
            href={`/beli-akun/${game}`}
            className="inline-block px-6 py-2.5 rounded-lg vexa-btn-gradient font-semibold text-sm"
          >
            Lihat Katalog Akun {GAME_NAMES[game]}
          </Link>
        </div>
      </div>
    );
  }

  const isML = game === 'mobile-legends';
  const waChatUrl = `https://wa.me/6285385104907?text=${encodeURIComponent(
    `Halo Admin VexaGame, saya ingin tanya/nego Akun ${GAME_NAMES[game]} (${account.code} - ${account.title} · ${account.total_price})`
  )}`;

  const handleApplyVoucher = (codeOverride?: string) => {
    const code = (codeOverride ?? voucherInput).trim().toUpperCase();
    if (!code) {
      setVoucherMsg({ ok: false, text: 'Masukkan kode voucher terlebih dahulu.' });
      return;
    }
    if (PROMO_CODES[code]) {
      setVoucherInput(code);
      setAppliedVoucher(code);
      setVoucherMsg({ ok: true, text: `Voucher ${code} aktif (${PROMO_CODES[code].label})!` });
    } else {
      setAppliedVoucher(null);
      setVoucherMsg({
        ok: false,
        text: 'Kode voucher tidak valid. Coba VEXAMURAH, HEMATML, HEMATFF, atau VEXA5.',
      });
    }
  };

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setFormError('Harap masukkan alamat Email aktif untuk pengiriman data akun.');
      return;
    }
    if (!whatsapp.trim()) {
      setFormError('Harap masukkan nomor WhatsApp aktif.');
      return;
    }
    setFormError('');
    setSimulatedPaid(false);
    const newId = `VXG-AKN-${Math.floor(100000 + Math.random() * 900000)}`;
    setInvoiceId(newId);
    saveOrder({
      id: newId,
      productName: `Akun ${GAME_NAMES[game]}`,
      productSlug: `beli-akun/${game}/${account.slug}`,
      targetAccount: `${account.code} · ${email.trim()}`,
      itemName: account.title,
      itemPrice: basePrice,
      voucherDiscount,
      paymentMethod: selectedPayment.account_name,
      adminFee,
      grandTotal,
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      status: 'Menunggu Pembayaran',
      createdAt: new Date().toISOString(),
    });
    setCheckoutModalOpen(true);
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 pt-5 pb-14">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm overflow-x-auto whitespace-nowrap">
          <li className="flex items-center">
            <Link href="/" className="text-[#FF0047] font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-white/60 shrink-0" />
          </li>
          <li className="flex items-center">
            <Link href={`/beli-akun/${game}`} className="text-white/80 hover:text-white">
              Beli Akun {GAME_NAMES[game]}
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-white/60 shrink-0" />
          </li>
          <li className="text-white font-semibold truncate">{account.title}</li>
        </ol>
      </nav>

      {/* Main 2-Column Layout Matching Real VexaGame Account Detail Page */}
      <div className="flex flex-col-reverse gap-x-8 lg:gap-x-10 lg:flex-row items-start">
        {/* LEFT COLUMN: Ulasan & Panduan / Jenis Akun */}
        <div
          id="topup-section-left"
          className="flex flex-shrink-0 flex-grow flex-col gap-y-6 w-full lg:w-[390px] xl:w-[420px] lg:flex-grow-0 mt-8 lg:mt-0"
        >
          {/* Card Ulasan */}
          <div className="rounded-xl border-2 border-[#EC1F3E] vexa-panel p-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <p className="text-xs text-white/65">Ulasan Pembeli</p>
                <div className="flex items-baseline gap-1 mt-0.5 tabular-nums">
                  <span className="text-2xl font-extrabold text-white">4.9</span>
                  <span className="text-xs text-white/65">/ 5.0</span>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Anti-Hackback</span>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm font-semibold text-white/85">Detail Ulasan</p>
              <div className="flex flex-col gap-y-2 pt-3">
                {RATING_BREAKDOWN.map((row) => (
                  <div key={row.star} className="flex items-center text-xs tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-white text-white shrink-0" />
                    <span className="ml-1.5 w-3 inline-block font-semibold">{row.star}</span>
                    <div className="relative ml-3 h-[6px] flex-grow rounded bg-white/25 overflow-hidden">
                      <div
                        className="h-full rounded"
                        style={{
                          width: row.pct,
                          backgroundImage:
                            'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="pt-4 text-xs leading-5 text-white/75">
                Apakah kamu menyukai produk ini? Beri tahu kami dan calon pembeli lainnya tentang
                pengalamanmu.
              </p>
            </div>
          </div>

          {/* Left Column Guide (PayLater DANA Cicil / Jenis Akun / Video Panduan) */}
          <div className="rounded-xl border-2 border-[#EC1F3E] vexa-panel p-6">
            {pageMeta.productGuideHtml ? (
              <div
                className="text-xs sm:text-sm text-white/85 vexa-rich-text"
                dangerouslySetInnerHTML={{ __html: pageMeta.productGuideHtml }}
              />
            ) : (
              <div className="text-xs sm:text-sm text-white/85 vexa-rich-text space-y-2">
                <p>
                  <strong>Keamanan Pembelian Akun {GAME_NAMES[game]} di VexaGame</strong>
                </p>
                <p>{pageMeta.desc}</p>
                <p>
                  Setelah pembayaran selesai, informasi login &amp; panduan pengamanan akun dikirim
                  otomatis melalui Email dan WhatsApp yang terdaftar.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Account Specs, Gallery, Voucher, Payment & Order Simulation */}
        <div id="topup-section-right" className="flex-grow w-full flex flex-col gap-6 min-w-0">
          {/* Account Header & Gallery Card */}
          <div className="rounded-xl border-2 border-[#EC1F3E] vexa-panel p-5 sm:p-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Gallery */}
              <div className="w-full md:w-[360px] shrink-0">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-black/50 border border-white/15">
                  <VexaImage
                    src={photos[activePhotoIdx] || account.picture_url}
                    alt={account.title}
                    className="w-full h-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setFullscreenGallery(true)}
                    className="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-lg bg-black/75 hover:bg-[#EC1F3E] text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Full Screenshot</span>
                  </button>
                </div>

                {photos.length > 1 && (
                  <div className="flex gap-2 mt-2.5 overflow-x-auto pb-1 scrollbar-hide">
                    {photos.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                          idx === activePhotoIdx ? 'border-[#F75A0E]' : 'border-white/20 opacity-70'
                        }`}
                      >
                        <VexaImage src={url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Account Title, Price, Status & Specs */}
              <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-400 text-[11px] font-bold">
                      Akun ready
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-black/50 border border-white/15 font-mono text-xs font-bold text-white/90">
                      Kode Akun: {account.code}
                    </span>
                  </div>

                  <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {account.title}
                  </h1>

                  <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#F75A0E]">
                      {account.total_price}
                    </span>
                    {account.original_price && account.original_price !== account.total_price && (
                      <span className="text-sm text-white/50 line-through">
                        {account.original_price}
                      </span>
                    )}
                    {account.discount_percentage > 0 && (
                      <span className="px-2 py-0.5 rounded bg-[#EC1F3E] text-white text-xs font-bold">
                        -{account.discount_percentage}%
                      </span>
                    )}
                  </div>

                  {isML && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                        <span className="text-white/60 block text-[11px]">Max Rank</span>
                        <span className="font-bold text-white flex items-center gap-1 mt-0.5">
                          <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span className="truncate">{account.meta_data?.max_rank || 'Mythic'}</span>
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                        <span className="text-white/60 block text-[11px]">Winrate</span>
                        <span className="font-bold text-white mt-0.5 block">
                          {account.meta_data?.winrate ? `${account.meta_data.winrate}%` : '-'}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                        <span className="text-white/60 block text-[11px]">Total Heroes</span>
                        <span className="font-bold text-white mt-0.5 block">
                          {account.meta_data?.hero_count || '-'}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                        <span className="text-white/60 block text-[11px]">Total Skin</span>
                        <span className="font-bold text-white mt-0.5 block">
                          {account.meta_data?.skin_count || '-'}
                        </span>
                      </div>
                    </div>
                  )}

                  {account.meta_data?.collector && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{account.meta_data.collector}</span>
                    </div>
                  )}
                </div>

                {/* Authentic Listing Description */}
                <div className="rounded-xl bg-black/40 border border-white/15 p-4">
                  <div
                    className="text-xs sm:text-sm text-white/90 vexa-rich-text"
                    dangerouslySetInnerHTML={{ __html: account.description }}
                  />
                </div>

                {/* Tags + Secondary Chat Admin */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {(account.tag || []).map((t) => (
                      <Link
                        key={t.slug}
                        href={`/beli-akun/${game}?search=${encodeURIComponent(t.name)}`}
                        className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#EC1F3E]/35 border border-white/15 text-[11px] font-medium"
                      >
                        #{t.name}
                      </Link>
                    ))}
                  </div>
                  <a
                    href={waChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-emerald-600/80 border border-white/20 text-xs font-bold text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Admin (Nego)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Unified Checkout Form Matching Real Site */}
          <form
            id="order-form"
            onSubmit={handleOrder}
            className="rounded-xl border-2 border-[#EC1F3E] px-5 lg:px-8 py-8 vexa-panel"
          >
            {/* Step 1: Kode Voucher */}
            <div className="pb-8">
              <FormRibbon title="1. Kode Voucher (Opsional)" />

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Ticket className="w-4 h-4 text-[#7C7C7C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value)}
                    placeholder="Masukkan kode voucher (misal: VEXAMURAH)"
                    className="w-full rounded-md bg-[#0000005C] pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E] uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleApplyVoucher()}
                  className="px-5 py-3 rounded-md vexa-btn-gradient font-semibold text-sm text-white cursor-pointer hover:brightness-110 shrink-0"
                >
                  Pakai
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-white/60">Kode promo:</span>
                {Object.entries(PROMO_CODES).map(([code, info]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleApplyVoucher(code)}
                    className="px-2.5 py-1 rounded bg-white/10 hover:bg-[#EC1F3E]/35 border border-white/15 text-[11px] font-mono font-semibold cursor-pointer"
                  >
                    {code} · {info.label}
                  </button>
                ))}
              </div>

              {voucherMsg && (
                <p
                  className={`mt-2 text-xs font-semibold flex items-center gap-1.5 ${
                    voucherMsg.ok ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {voucherMsg.ok ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{voucherMsg.text}</span>
                </p>
              )}
            </div>

            {/* Step 2: Metode Pembayaran */}
            <div className="pb-8">
              <FormRibbon title={`2. Metode Pembayaran (${paymentMethods.length} Metode)`} />

              <div className="flex flex-wrap gap-1.5 mb-4">
                {['ALL', ...Object.keys(groupedPayments)].map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setOpenPaymentGroup(grp)}
                    className={`px-3 py-1 rounded-full border text-xs font-semibold cursor-pointer ${
                      openPaymentGroup === grp
                        ? 'bg-[#EC1F3E] border-[#EC1F3E] text-white'
                        : 'bg-black/35 border-white/20 text-white/75 hover:text-white'
                    }`}
                  >
                    {grp === 'ALL' ? 'Semua Metode' : grp}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {Object.entries(groupedPayments)
                  .filter(([cat]) => openPaymentGroup === 'ALL' || openPaymentGroup === cat)
                  .map(([category, methods]) => (
                    <div key={category}>
                      <div className="flex items-center gap-2 text-xs font-bold text-white/80 mb-2">
                        {category === 'E-Wallet' ? (
                          <QrCode className="w-4 h-4 text-[#F75A0E]" />
                        ) : category === 'Bank Virtual Account' ? (
                          <CreditCard className="w-4 h-4 text-[#F75A0E]" />
                        ) : (
                          <Store className="w-4 h-4 text-[#F75A0E]" />
                        )}
                        <span>{category}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {methods.map((pm) => {
                          const isSel = selectedPayment.id === pm.id;
                          const fee = calculateAdminFee(subtotalAfterVoucher, pm);
                          const pmTotal = subtotalAfterVoucher + fee;
                          return (
                            <button
                              key={pm.id}
                              type="button"
                              onClick={() => setSelectedPayment(pm)}
                              className={`rounded-xl p-3 border-2 text-left flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                                isSel
                                  ? 'border-[#F75A0E] bg-[#EC1F3E]/30 shadow-[0_0_16px_rgba(236,31,62,0.45)]'
                                  : 'border-white/20 bg-black/40 hover:border-[#EC1F3E]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <VexaImage
                                  src={pm.picture_url}
                                  alt={pm.account_name}
                                  fallbackLabel={pm.account_name}
                                  className="w-12 h-8 object-contain rounded bg-white p-1 shrink-0"
                                />
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-white truncate">
                                    {pm.account_name}
                                  </p>
                                  <p className="text-[11px] text-white/60 tabular-nums">
                                    {formatAdminBadge(pm)}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right shrink-0 tabular-nums">
                                <p className="text-xs font-extrabold text-[#F75A0E]">
                                  {formatRupiah(pmTotal)}
                                </p>
                                <p className="text-[10px] text-white/55">
                                  Admin {formatRupiah(fee)}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Step 3: Masukkan Data Diri */}
            <div>
              <FormRibbon title="3. Masukkan Data Diri (Email dan Nomor WhatsApp)" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Contoh: kamu@email.com"
                    className="w-full rounded-md bg-[#0000005C] px-4 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">No Whatsapp</label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-md bg-[#0000005C] px-4 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E]"
                  />
                </div>
              </div>

              {/* Ringkasan Pesanan Bottom Bar */}
              <div className="rounded-xl bg-black/50 border border-white/15 p-4 space-y-2 text-xs sm:text-sm tabular-nums mb-4">
                <div className="flex justify-between gap-2">
                  <span className="text-white/70">1 x {account.title}</span>
                  <span className="font-bold text-white">{formatRupiah(basePrice)}</span>
                </div>
                {voucherDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Diskon Voucher ({appliedVoucher})</span>
                    <span>-{formatRupiah(voucherDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-white/70">
                    Biaya Admin ({selectedPayment.account_name})
                  </span>
                  <span>{formatRupiah(adminFee)}</span>
                </div>
                <div className="pt-2.5 border-t border-white/15 flex justify-between items-center text-base sm:text-lg font-extrabold">
                  <span>Total</span>
                  <span className="text-[#F75A0E]">{formatRupiah(grandTotal)}</span>
                </div>
              </div>

              {formError && (
                <div className="mb-4 p-3 rounded-lg bg-[#EC1F3E]/25 border border-[#EC1F3E] text-xs font-semibold text-white flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-300" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-extrabold text-sm sm:text-base text-white hover:brightness-110 transition-all cursor-pointer"
                style={{
                  boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 4px 24px #91071B',
                  backgroundImage:
                    'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
                }}
              >
                Order Sekarang · {formatRupiah(grandTotal)}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Rekomendasi Akun */}
      {recommendations.length > 0 && (
        <section className="mt-14">
          <RibbonTitle title="Rekomendasi Akun" iconSrc="https://vexagame.com/icon-user.webp" />
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {recommendations.map((rec) => (
              <Link
                key={rec.code}
                href={`/beli-akun/${game}/${rec.slug}`}
                className="rounded-xl bg-glassy hover-glassy border-2 border-[#EC1F3E] p-3 sm:p-4 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-black/40">
                    <VexaImage
                      src={rec.picture_url}
                      alt={rec.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-[#EC1F3E]/75 text-[10px] font-mono font-bold text-white">
                      {rec.code}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                    {rec.title}
                  </h3>
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/15 flex items-end justify-between tabular-nums">
                  <div>
                    <p className="text-[10px] text-white/50 line-through">{rec.original_price}</p>
                    <p className="text-sm font-extrabold text-[#F75A0E]">{rec.total_price}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md vexa-btn-gradient text-[11px] font-bold text-white">
                    Beli
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {pageMeta.faqs && pageMeta.faqs.length > 0 && (
        <section className="mt-14">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-start">
            <div>
              <h2 className="font-bold text-2xl sm:text-4xl leading-[125%]">
                Punya Pertanyaan? <br />
                Kami Punya <span className="text-[#F75A0E]">Jawabannya</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-white/75 max-w-md">
                Panduan keamanan transaksi, sistem garansi anti-hackback, hingga pengiriman otomatis
                data akun {GAME_NAMES[game]}.
              </p>
            </div>
            <FaqAccordion items={pageMeta.faqs.slice(0, 8)} />
          </div>
        </section>
      )}

      {/* Full Screenshot Lightbox */}
      {fullscreenGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setFullscreenGallery(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-[#EC1F3E] text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-black border border-white/20">
              <VexaImage
                src={photos[activePhotoIdx] || account.picture_url}
                alt={account.title}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Modal Ringkasan Pesanan & Simulasi Pembayaran */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-[#EC1F3E] bg-[#1B0209] p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <div>
                <p className="text-xs text-[#F75A0E] font-semibold">Simulasi Pesanan Akun</p>
                <h3 className="text-lg font-extrabold text-white">Ringkasan Pesanan</h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {simulatedPaid ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xl font-extrabold text-white">Pembayaran Sukses!</h4>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">
                    Data login akun <strong>{account.title}</strong> ({account.code}) sedang
                    dikirim otomatis ke Email <strong>{email}</strong> &amp; WhatsApp{' '}
                    <strong>{whatsapp}</strong>.
                  </p>
                </div>
                <div className="rounded-xl bg-black/40 border border-white/15 p-4 text-xs text-left space-y-1.5 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-white/60">No. Invoice</span>
                    <span className="font-mono font-bold">{invoiceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Kode Akun</span>
                    <span className="font-mono font-bold text-[#F75A0E]">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Status</span>
                    <span className="text-emerald-400 font-bold">Sukses · Terkirim</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutModalOpen(false)}
                  className="w-full py-3 rounded-xl vexa-btn-gradient font-bold text-sm cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="rounded-xl bg-black/45 border border-white/15 p-4 space-y-2 text-xs sm:text-sm tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-white/65">No. Invoice</span>
                    <span className="font-mono font-bold text-white">{invoiceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Akun</span>
                    <span className="font-semibold text-right">{account.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Kode Akun</span>
                    <span className="font-mono font-bold text-[#F75A0E]">{account.code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Metode Pembayaran</span>
                    <span className="font-semibold">{selectedPayment.account_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Email Pengiriman</span>
                    <span>{email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">WhatsApp</span>
                    <span>{whatsapp}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between">
                    <span className="text-white/65">Harga Akun</span>
                    <span>{formatRupiah(basePrice)}</span>
                  </div>
                  {voucherDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Diskon Voucher</span>
                      <span>-{formatRupiah(voucherDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-white/65">Biaya Admin</span>
                    <span>{formatRupiah(adminFee)}</span>
                  </div>
                  <div className="pt-2 border-t border-white/15 flex justify-between text-base font-extrabold">
                    <span>Total Bayar</span>
                    <span className="text-[#F75A0E]">{formatRupiah(grandTotal)}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-white/5 border border-[#EC1F3E]/50 p-4 text-center space-y-2">
                  <p className="text-xs text-white/75">
                    Kode Pembayaran Simulasi ({selectedPayment.account_name})
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="font-mono text-base sm:text-lg font-extrabold tracking-wider text-white">
                      8808123490127741
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode('8808123490127741')}
                      className="p-1.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                      aria-label="Salin kode"
                    >
                      {copiedCode ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-[11px] text-white/55">
                    Ini adalah simulasi checkout seperti alur situs asli. Klik tombol di bawah untuk
                    mensimulasikan pembayaran lunas.
                  </p>
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl border border-white/25 text-xs sm:text-sm font-semibold hover:bg-white/10 cursor-pointer"
                  >
                    Ubah Pesanan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatedPaid(true);
                      saveOrder({
                        id: invoiceId,
                        productName: `Akun ${GAME_NAMES[game]}`,
                        productSlug: `beli-akun/${game}/${account.slug}`,
                        targetAccount: `${account.code} · ${email.trim()}`,
                        itemName: account.title,
                        itemPrice: basePrice,
                        voucherDiscount,
                        paymentMethod: selectedPayment.account_name,
                        adminFee,
                        grandTotal,
                        whatsapp: whatsapp.trim(),
                        email: email.trim(),
                        status: 'Berhasil · Terkirim Instan',
                        createdAt: new Date().toISOString(),
                      });
                    }}
                    className="flex-1 py-2.5 rounded-xl vexa-btn-gradient text-xs sm:text-sm font-extrabold text-white cursor-pointer hover:brightness-110"
                  >
                    Simulasi Bayar Lunas
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
