import React, { useEffect, useMemo, useState } from 'react';
import {
  Star,
  Package,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Ticket,
  Copy,
  Check,
  X,
  AlertCircle,
  QrCode,
  CreditCard,
  Store,
  Eye,
  EyeOff,
} from 'lucide-react';
import { TOPUP_DATA } from '../data/topupData';
import {
  CatalogInputField,
  CatalogItem,
  getCatalogProduct,
  resolveProductHref,
} from '../data/catalog';
import { Link, useRouter } from '../lib/router';
import {
  calculateAdminFee,
  formatAdminBadge,
  formatRupiah,
  PaymentMethod,
} from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { saveOrder } from '../lib/orders';

const PROMO_CODES: Record<string, { label: string; type: 'nominal' | 'percent'; value: number }> = {
  VEXAMURAH: { label: 'Diskon Rp 2.000', type: 'nominal', value: 2000 },
  HEMATML: { label: 'Diskon Rp 3.000', type: 'nominal', value: 3000 },
  HEMATFF: { label: 'Diskon Rp 2.500', type: 'nominal', value: 2500 },
  VEXA5: { label: 'Potongan 5% (maks Rp 10.000)', type: 'percent', value: 5 },
};

const RATING_BREAKDOWN = [
  { star: 5, pct: '89%' },
  { star: 4, pct: '7%' },
  { star: 3, pct: '2%' },
  { star: 2, pct: '1%' },
  { star: 1, pct: '1%' },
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

function ProductHeaderCard({
  name,
  subTitle,
  pictureUrl,
  rating,
  orderCount,
}: {
  name: string;
  subTitle: string | null;
  pictureUrl: string;
  rating: string | number;
  orderCount: string | number;
}) {
  return (
    <div className="py-8 px-4 sm:pl-7 sm:pb-14 lg:pb-9">
      <div className="flex flex-col sm:flex-row items-center sm:items-end gap-14 sm:gap-6">
        <div className="shrink-0 relative sm:self-start">
          <VexaImage
            src="https://vexagame.com/img/topup/product-mask.webp"
            alt=""
            className="absolute -bottom-14 left-0 w-[90px] h-auto pointer-events-none"
          />
          <VexaImage
            src={pictureUrl}
            alt={name}
            className="relative w-[90px] h-[90px] border-2 border-[#EC1F3E] rounded-md object-cover shadow-[0px_2.76px_11.02px_0px_#FFFFFF4D_inset]"
          />
          <VexaImage
            src="https://vexagame.com/img/topup/product-overlay.webp"
            alt=""
            className="absolute top-1 left-0 w-[90px] h-auto pointer-events-none"
          />
        </div>
        <div className="text-center sm:text-left flex flex-col gap-1.5 grow min-w-0">
          <h1 className="font-extrabold text-xl sm:text-2xl leading-7 text-white">{name}</h1>
          {subTitle && <p className="text-xs text-gray-300 font-medium">{subTitle}</p>}
          <div className="w-full justify-around flex gap-2 mt-3 pt-2 border-t border-white/15">
            <div className="flex flex-col items-center">
              <Star className="w-4 h-4 fill-white text-white" />
              <div className="pt-2 text-center tabular-nums">
                <span className="text-xs font-semibold">{rating || '5.0'}</span>
                <span className="text-[10px] font-semibold text-white/75"> / 5.0</span>
              </div>
            </div>
            <div className="border-l border-white/30" />
            <div className="flex flex-col items-center">
              <Package className="w-4 h-4 text-white" />
              <div className="pt-2 text-center">
                <span className="text-[10px] font-medium">{orderCount || '10 rb+ terjual'}</span>
              </div>
            </div>
            <div className="border-l border-white/30" />
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-white" />
              <div className="pt-2 text-center">
                <span className="text-[10px] font-medium">100% Terpercaya</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function isFieldOptional(field: CatalogInputField): boolean {
  const n = field.name.toLowerCase();
  return (
    n === 'note' ||
    n === 'note_2' ||
    n === 'note_3' ||
    n.includes('opsional') ||
    field.label.toLowerCase().includes('opsional')
  );
}

export function TopUpPage({ slug }: { slug: string }) {
  const { search } = useRouter();
  const productData = useMemo(() => getCatalogProduct(slug), [slug]);
  const isML = slug === 'mobile-legends';
  const isFF = slug === 'free-fire';

  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [showIdHelp, setShowIdHelp] = useState(false);

  const [activeCategory, setActiveCategory] = useState<string>('Semua Kategori');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(
    () => productData?.items?.[0] ?? null
  );

  useEffect(() => {
    const params = new URLSearchParams(search);
    const preselectId = Number(params.get('product_item_id'));
    const preselect =
      preselectId && productData?.items?.find((it) => it.id === preselectId);
    setActiveCategory('Semua Kategori');
    setSelectedItem(preselect || productData?.items?.[0] || null);
    setFormValues({});
    setShowSecrets({});
    setShowIdHelp(false);
    setFormError('');
  }, [slug, productData, search]);

  const paymentMethods = TOPUP_DATA.paymentMethods as PaymentMethod[];
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(paymentMethods[0]);
  const [openPaymentGroup, setOpenPaymentGroup] = useState<string>('ALL');

  const [voucherInput, setVoucherInput] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);
  const [voucherMsg, setVoucherMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [simulatedPaid, setSimulatedPaid] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [invoiceId, setInvoiceId] = useState('');

  const categoryTabs = useMemo(() => {
    if (!productData) return [];
    const iconByCat = new Map<string, string | null>();
    for (const item of productData.items) {
      if (!iconByCat.has(item.category_name) && item.icon_url) {
        iconByCat.set(item.category_name, item.icon_url);
      }
    }
    return [
      { name: 'Semua Kategori', icon: null as string | null },
      ...productData.categories.map((c) => ({
        name: c.name,
        icon: iconByCat.get(c.name) ?? null,
      })),
    ];
  }, [productData]);

  const filteredItems = useMemo(() => {
    if (!productData) return [];
    if (activeCategory === 'Semua Kategori') return productData.items;
    return productData.items.filter((i) => i.category_name === activeCategory);
  }, [productData, activeCategory]);

  const groupedPayments = useMemo(() => {
    const groups: Record<string, PaymentMethod[]> = {};
    for (const pm of paymentMethods) {
      if (!groups[pm.category]) groups[pm.category] = [];
      groups[pm.category].push(pm);
    }
    return groups;
  }, [paymentMethods]);

  const itemPrice = selectedItem?.total_price ?? 0;

  const voucherDiscount = useMemo(() => {
    if (!appliedVoucher || itemPrice <= 0) return 0;
    const rule = PROMO_CODES[appliedVoucher];
    if (!rule) return 0;
    if (rule.type === 'nominal') return Math.min(rule.value, Math.max(0, itemPrice - 1000));
    return Math.min(10000, Math.floor((itemPrice * rule.value) / 100));
  }, [appliedVoucher, itemPrice]);

  const subtotalAfterVoucher = Math.max(0, itemPrice - voucherDiscount);
  const adminFee = calculateAdminFee(subtotalAfterVoucher, selectedPayment);
  const grandTotal = subtotalAfterVoucher + adminFee;

  const variants = useMemo(() => {
    if (!productData || !productData.children || productData.children.length === 0) {
      return [];
    }
    return [
      {
        name: productData.name,
        href: resolveProductHref(productData.slug),
        img: productData.picture_url,
        active: true,
      },
      ...productData.children.map((ch) => ({
        name: ch.name,
        href: resolveProductHref(ch.slug),
        img: ch.picture_url,
        active: false,
      })),
    ];
  }, [productData]);

  if (!productData) {
    return (
      <div className="container mx-auto max-w-screen-md px-4 py-20 text-center">
        <div className="vexa-panel rounded-2xl border-2 border-[#EC1F3E] p-8">
          <h1 className="text-2xl font-bold mb-2">Produk Tidak Ditemukan</h1>
          <p className="text-sm text-white/75 mb-6">
            Produk dengan slug &ldquo;{slug}&rdquo; belum tersedia saat ini.
          </p>
          <Link
            href="/produk"
            className="inline-block px-6 py-2.5 rounded-lg vexa-btn-gradient font-semibold text-sm"
          >
            Jelajahi Semua Produk
          </Link>
        </div>
      </div>
    );
  }

  const inputFields = productData.input_format || [];
  const hasVariantStep = variants.length > 0;
  const hasAccountStep = inputFields.length > 0;

  let stepCounter = 1;
  const stepVariantNum = hasVariantStep ? stepCounter++ : 0;
  const stepAccountNum = hasAccountStep ? stepCounter++ : 0;
  const stepItemNum = stepCounter++;
  const stepPaymentNum = stepCounter++;
  const stepBuyerNum = stepCounter++;

  const buildOrderLabel = (): string => {
    if (!hasAccountStep) {
      return `WA ${whatsapp.trim()}`;
    }
    if (isML && formValues.player_id && formValues.server_id) {
      return `${formValues.player_id.trim()} (${formValues.server_id.trim()})`;
    }
    const parts = inputFields
      .filter((f) => f.type !== 'password')
      .map((f) => (formValues[f.name] || '').trim())
      .filter(Boolean);
    return parts.join(' · ') || whatsapp.trim();
  };

  const orderLabel = buildOrderLabel();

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

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    for (const field of inputFields) {
      if (!isFieldOptional(field) && !(formValues[field.name] || '').trim()) {
        setFormError(`Harap lengkapi kolom ${field.label} terlebih dahulu.`);
        return;
      }
    }
    if (!selectedItem) {
      setFormError('Harap pilih nominal item terlebih dahulu.');
      return;
    }
    if (!whatsapp.trim()) {
      setFormError('Harap masukkan nomor WhatsApp aktif untuk notifikasi pesanan.');
      return;
    }
    setFormError('');
    setSimulatedPaid(false);
    const prefix = isML ? 'ML' : isFF ? 'FF' : slug.slice(0, 2).toUpperCase();
    const newId = `VXG-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    setInvoiceId(newId);
    saveOrder({
      id: newId,
      productName: productData.name,
      productSlug: productData.slug,
      targetAccount: orderLabel,
      itemName: selectedItem.name,
      itemPrice,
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

  const guideHtml =
    productData.description_public ||
    `<p><strong>Cara Top Up ${productData.name} di Vexa Game:</strong></p><ol><li>Masukkan data akun atau nomor tujuan dengan benar.</li><li>Pilih nominal item yang diinginkan.</li><li>Pilih metode pembayaran resmi dan masukkan nomor WhatsApp aktif.</li><li>Selesaikan pembayaran dan pesanan diproses otomatis 24 jam!</li></ol>`;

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
            <Link href="/produk" className="text-white/80 hover:text-white">
              {productData.category_name || 'Top Up'}
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-white/60 shrink-0" />
          </li>
          <li className="text-white font-semibold truncate">{productData.name}</li>
        </ol>
      </nav>

      {/* Main 2-Column VexaGame Layout */}
      <div className="flex flex-col-reverse gap-x-8 lg:gap-x-12 lg:flex-row items-start">
        {/* LEFT COLUMN */}
        <div
          id="topup-section-left"
          className="flex flex-shrink-0 flex-grow flex-col gap-y-8 w-full lg:w-[410px] xl:w-[438px] lg:flex-grow-0 mt-8 lg:mt-0"
        >
          {/* Desktop Product Card + Detail Ulasan */}
          <div className="rounded-xl border-2 border-[#EC1F3E] vexa-panel">
            <div className="hidden lg:block">
              <ProductHeaderCard
                name={productData.name}
                subTitle={productData.sub_title}
                pictureUrl={productData.picture_url}
                rating={productData.rating}
                orderCount={productData.order_count}
              />
            </div>

            {/* Detail Ulasan (5-to-1 Rating Breakdown) */}
            <div className="p-6 border-t-0 lg:border-t border-white/15">
              <p className="text-sm font-semibold text-white/85">Detail Ulasan</p>
              <div className="flex flex-col gap-y-2 pt-4">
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
              <p className="pt-5 text-xs leading-5 text-white/75">
                Apakah kamu menyukai produk ini? Beri tahu kami dan calon pembeli lainnya tentang
                pengalamanmu.
              </p>
            </div>
          </div>

          {/* Panduan & Deskripsi */}
          <div className="rounded-xl border-2 border-[#EC1F3E] vexa-panel p-6">
            <div
              className="text-xs sm:text-sm text-white/85 vexa-rich-text max-h-[460px] overflow-y-auto pr-1"
              dangerouslySetInnerHTML={{ __html: guideHtml }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div id="topup-section-right" className="flex-grow w-full flex flex-col gap-6">
          {/* Mobile Product Header Card */}
          <div className="rounded-xl border-2 border-[#EC1F3E] vexa-panel lg:hidden">
            <ProductHeaderCard
              name={productData.name}
              subTitle={productData.sub_title}
              pictureUrl={productData.picture_url}
              rating={productData.rating}
              orderCount={productData.order_count}
            />
          </div>

          {/* Unified Order Form */}
          <form
            id="order-form"
            onSubmit={handleCheckout}
            className="rounded-xl border-2 border-[#EC1F3E] px-5 lg:px-8 py-8 vexa-panel"
          >
            {/* Optional Step: Pilih Varian Produk */}
            {hasVariantStep && (
              <div className="pb-8">
                <FormRibbon title={`${stepVariantNum}. Pilih Varian Produk`} />
                <div className="flex flex-nowrap gap-2.5 lg:gap-4 scrollbar-hide overflow-x-auto pb-1">
                  {variants.map((v) => (
                    <Link
                      key={`${v.href}-${v.name}`}
                      href={v.href}
                      className="px-4 py-1.5 rounded-full inline-flex shrink-0 text-xs sm:text-sm gap-x-2 items-center border-2 border-[#EC1F3E] font-medium hover:brightness-110 transition-all"
                      style={{
                        backgroundImage: v.active
                          ? 'linear-gradient(197.65deg, rgba(233, 15, 76, 0.6) 12.4%, rgba(236, 31, 62, 0.6) 27.93%, rgba(243, 73, 27, 0.6) 68.56%, rgba(247, 90, 14, 0.6) 90.07%)'
                          : 'linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(153, 153, 153, 0.2) 100%)',
                      }}
                    >
                      <VexaImage
                        src={v.img}
                        alt={v.name}
                        className="rounded-sm object-cover w-6 h-6 shrink-0"
                      />
                      <span className="whitespace-nowrap">{v.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Dynamic Data Akun Step (Only when input_format is non-empty) */}
            {hasAccountStep && (
              <div className="pb-8">
                <FormRibbon title={`${stepAccountNum}. Data Akun`} />
                <div
                  className={`grid gap-x-6 gap-y-4 ${
                    inputFields.length >= 2 ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {inputFields.map((field) => {
                    const val = formValues[field.name] ?? '';
                    const isPass = field.type === 'password';
                    const isNum = field.type === 'number';
                    const isOption =
                      field.type === 'option' && Array.isArray(field.data) && field.data.length > 0;
                    const visible = !!showSecrets[field.name];

                    return (
                      <div key={field.name} className="flex flex-col gap-y-2">
                        <label className="block text-sm font-semibold">
                          {field.label}
                          {isFieldOptional(field) && (
                            <span className="ml-1.5 text-xs font-normal text-white/55">
                              (Opsional)
                            </span>
                          )}
                        </label>

                        {isOption ? (
                          <select
                            value={val}
                            onChange={(e) =>
                              setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                            }
                            className="w-full rounded-md bg-[#140207] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#EC1F3E]"
                          >
                            <option value="">{field.placeholder || `Pilih ${field.label}`}</option>
                            {field.data!.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.text}
                              </option>
                            ))}
                          </select>
                        ) : isPass ? (
                          <div className="relative">
                            <input
                              type={visible ? 'text' : 'password'}
                              value={val}
                              onChange={(e) =>
                                setFormValues((prev) => ({
                                  ...prev,
                                  [field.name]: e.target.value,
                                }))
                              }
                              placeholder={field.placeholder || `Masukkan ${field.label}`}
                              className="w-full rounded-md bg-[#0000005C] pl-4 pr-11 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E]"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setShowSecrets((prev) => ({
                                  ...prev,
                                  [field.name]: !prev[field.name],
                                }))
                              }
                              aria-label={visible ? 'Sembunyikan password' : 'Lihat password'}
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/60 hover:text-white cursor-pointer"
                            >
                              {visible ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        ) : (
                          <input
                            type="text"
                            inputMode={isNum ? 'numeric' : 'text'}
                            value={val}
                            onChange={(e) =>
                              setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                            }
                            placeholder={field.placeholder || `Masukkan ${field.label}`}
                            className={`w-full rounded-md bg-[#0000005C] px-4 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E] ${
                              isNum ? 'tabular-nums' : ''
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}

                  <div className="col-span-full">
                    <button
                      type="button"
                      onClick={() => setShowIdHelp((v) => !v)}
                      className="px-4 py-2 cursor-pointer inline-flex shrink-0 text-sm gap-x-2 items-center rounded-md border-2 border-[#EC1F3E] hover:brightness-110"
                      style={{
                        boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 1.93px 19.29px #91071B',
                        backgroundImage:
                          'linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(153, 153, 153, 0.2) 100%)',
                      }}
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span className="font-semibold">Petunjuk</span>
                    </button>
                    {showIdHelp && (
                      <div className="mt-3 p-3.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white/85 leading-relaxed">
                        {isML ? (
                          <p>
                            Untuk menemukan Player ID &amp; Server ID Anda, klik avatar profil di
                            pojok kiri atas lobby Mobile Legends. Contoh: <strong>123456789 (2145)</strong>.
                          </p>
                        ) : isFF ? (
                          <p>
                            Buka game Free Fire, klik ikon profil di pojok kiri atas layar. Salin
                            angka Player ID yang tertera di bawah nickname akun Anda.
                          </p>
                        ) : (
                          <p>
                            Pastikan semua data yang dimasukkan pada kolom di atas sesuai dengan akun
                            atau nomor tujuan pada aplikasi {productData.name} agar pesanan dapat
                            langsung diproses tanpa kendala.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step: Pilih Item */}
            <div className="pb-8">
              <FormRibbon title={`${stepItemNum}. Pilih Item`} />

              {!hasAccountStep && (
                <div className="mb-4 p-3 rounded-lg bg-black/40 border border-white/15 text-xs text-white/80">
                  Produk ini tidak memerlukan ID akun game. Kode voucher / detail pesanan akan
                  dikirim langsung ke nomor WhatsApp &amp; Email Anda.
                </div>
              )}

              {/* Sticky Category Filter Bar inside Form */}
              {categoryTabs.length > 2 && (
                <div
                  className="sticky top-[72px] lg:top-[90px] z-20 -mx-5 px-5 py-3 lg:-mx-8 lg:px-8 flex flex-nowrap scrollbar-hide overflow-x-auto gap-2 lg:gap-3 backdrop-blur-md mb-4 rounded-md"
                  style={{ background: 'rgba(47, 40, 40, 0.85)' }}
                >
                  {categoryTabs.map((cat) => {
                    const active = activeCategory === cat.name;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => setActiveCategory(cat.name)}
                        className="px-4 py-1.5 rounded-full inline-flex text-xs sm:text-sm gap-x-2 items-center shrink-0 border-2 border-[#EC1F3E] font-medium cursor-pointer hover:brightness-110 transition-all"
                        style={{
                          backgroundImage: active
                            ? 'linear-gradient(197.65deg, rgba(233, 15, 76, 0.6) 12.4%, rgba(236, 31, 62, 0.6) 27.93%, rgba(243, 73, 27, 0.6) 68.56%, rgba(247, 90, 14, 0.6) 90.07%)'
                            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(153, 153, 153, 0.2) 100%)',
                        }}
                      >
                        {cat.icon && (
                          <VexaImage
                            src={cat.icon}
                            alt=""
                            className="w-5 h-5 object-contain shrink-0"
                          />
                        )}
                        <span className="whitespace-nowrap">{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Nominal Grid */}
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 max-h-[520px] overflow-y-auto pr-1">
                  {filteredItems.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className={`text-left rounded-xl p-3 border-2 transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? 'border-[#F75A0E] bg-[#EC1F3E]/30 shadow-[0_0_20px_rgba(236,31,62,0.5)]'
                            : 'border-white/20 bg-black/40 hover:border-[#EC1F3E]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">
                            {item.name}
                          </span>
                          {item.icon_url && (
                            <VexaImage
                              src={item.icon_url}
                              alt=""
                              className="w-5 h-5 object-contain shrink-0"
                            />
                          )}
                        </div>

                        <div className="pt-1.5 border-t border-white/10 flex items-end justify-between gap-1 tabular-nums">
                          <div>
                            {item.original_price > item.total_price && (
                              <p className="text-[10px] text-white/50 line-through">
                                {formatRupiah(item.original_price)}
                              </p>
                            )}
                            <p className="text-xs sm:text-sm font-extrabold text-[#F75A0E]">
                              {formatRupiah(item.total_price)}
                            </p>
                          </div>
                          {item.discount_percentage > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-[#EC1F3E] text-[10px] font-bold text-white shrink-0">
                              -{item.discount_percentage}%
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-black/40 border border-white/15 text-center text-xs text-white/75">
                  Stok nominal untuk produk ini sedang diperbarui. Silakan hubungi CS 24/7 jika
                  membutuhkan bantuan pemesanan.
                </div>
              )}

              {selectedItem && selectedItem.description && (
                <div className="mt-4 p-3 rounded-lg bg-black/45 border border-white/15 text-xs text-white/85 vexa-rich-text max-h-40 overflow-y-auto">
                  <div dangerouslySetInnerHTML={{ __html: selectedItem.description }} />
                </div>
              )}
            </div>

            {/* Step: Pilih Pembayaran */}
            <div className="pb-8">
              <FormRibbon title={`${stepPaymentNum}. Pilih Pembayaran (${paymentMethods.length} Metode)`} />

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

            {/* Step: Voucher & Data Diri */}
            <div>
              <FormRibbon title={`${stepBuyerNum}. Voucher Promo & Data Pembeli`} />

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Kode Voucher (Opsional)
                </label>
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
                    Pakai Voucher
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

              {/* WhatsApp & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-sm font-semibold mb-1.5">
                    No. WhatsApp Aktif
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-md bg-[#0000005C] px-4 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">
                    Email (Opsional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Contoh: kamu@email.com"
                    className="w-full rounded-md bg-[#0000005C] px-4 py-3 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none focus:ring-2 focus:ring-[#EC1F3E]"
                  />
                </div>
              </div>

              {/* Ringkasan Rincian Biaya */}
              <div className="rounded-xl bg-black/45 border border-white/15 p-4 space-y-2 text-xs sm:text-sm tabular-nums mb-4">
                <div className="flex justify-between">
                  <span className="text-white/70">Item Dipilih</span>
                  <span className="font-semibold text-white text-right">
                    {selectedItem ? selectedItem.name : '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Harga Item</span>
                  <span>{formatRupiah(itemPrice)}</span>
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
                  <span>Total Pembayaran</span>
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
                disabled={!selectedItem}
                className="w-full py-3.5 rounded-xl font-extrabold text-sm sm:text-base text-white hover:brightness-110 transition-all cursor-pointer disabled:opacity-50"
                style={{
                  boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 4px 24px #91071B',
                  backgroundImage:
                    'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
                }}
              >
                Pesan Sekarang · {formatRupiah(grandTotal)}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Product FAQ Section */}
      {productData.faqs && productData.faqs.length > 0 && (
        <section className="mt-14">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-start">
            <div>
              <h2 className="font-bold text-2xl sm:text-4xl leading-[125%]">
                Pertanyaan Seputar <br />
                <span className="text-[#F75A0E]">{productData.name}</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-white/75 max-w-md">
                Informasi lengkap seputar proses pengisian, garansi legalitas, dan bantuan pesanan
                24/7.
              </p>
            </div>
            <FaqAccordion items={productData.faqs.slice(0, 8)} />
          </div>
        </section>
      )}

      {/* Modal Ringkasan Simulasi Transaksi */}
      {checkoutModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-[#EC1F3E] bg-[#1B0209] p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <div>
                <p className="text-xs text-[#F75A0E] font-semibold">Simulasi Pesanan VexaGame</p>
                <h3 className="text-lg font-extrabold text-white">Ringkasan Transaksi</h3>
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
                  <h4 className="text-xl font-extrabold text-white">Pembayaran Terkonfirmasi!</h4>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">
                    Item <strong>{selectedItem.name}</strong> sedang dikirim otomatis ke target{' '}
                    <strong className="font-mono">{orderLabel}</strong>.
                  </p>
                </div>
                <div className="rounded-xl bg-black/40 border border-white/15 p-4 text-xs text-left space-y-1.5 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-white/60">No. Invoice</span>
                    <span className="font-mono font-bold">{invoiceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Status</span>
                    <span className="text-emerald-400 font-bold">Sukses · Instan</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Notifikasi WA</span>
                    <span>{whatsapp}</span>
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
                    <span className="text-white/65">Produk</span>
                    <span className="font-semibold text-right">{productData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Target Pesanan</span>
                    <span className="font-mono font-bold text-[#F75A0E] text-right">
                      {orderLabel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Item</span>
                    <span className="font-semibold text-right">{selectedItem.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">Metode Pembayaran</span>
                    <span className="font-semibold">{selectedPayment.account_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/65">WhatsApp</span>
                    <span>{whatsapp}</span>
                  </div>
                  {email && (
                    <div className="flex justify-between">
                      <span className="text-white/65">Email</span>
                      <span>{email}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-white/10 flex justify-between">
                    <span className="text-white/65">Harga Item</span>
                    <span>{formatRupiah(itemPrice)}</span>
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

                {/* Simulated Payment Code / VA */}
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
                    Ini adalah simulasi checkout. Klik tombol di bawah untuk mensimulasikan
                    pembayaran berhasil.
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
                        productName: productData.name,
                        productSlug: productData.slug,
                        targetAccount: orderLabel,
                        itemName: selectedItem.name,
                        itemPrice,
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
