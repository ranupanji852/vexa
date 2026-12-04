import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { HOME_DATA } from '../data/homeData';
import { Link, useRouter } from '../lib/router';
import { getAccountsByGame, resolveProductHref } from '../data/catalog';
import { formatDateId, formatRupiah, stripHtml } from '../lib/format';
import { VexaImage } from '../components/VexaImage';
import { RibbonTitle } from '../components/RibbonTitle';
import { FaqAccordion } from '../components/FaqAccordion';

const MEDIA_OUTLETS = [
  {
    name: 'detik.com',
    href: 'https://inet.detik.com/games-news/d-8397143/jelang-lebaran-vexagame-beri-diskon-diamond-ff-hingga-19',
    logo: 'https://vexagame.com/_next/static/media/detik.42m-fme3c03bo.png',
  },
  {
    name: 'tribunnews.com',
    href: 'https://www.tribunnews.com/new-economy/7802023/vexagame-aman-atau-tidak-ini-bukti-nyata-kenapa-ribuan-gamer-indonesia-percaya-top-up-ff-di-sini',
    logo: 'https://vexagame.com/_next/static/media/tribunnews.3jv1fvkn4781x.png',
  },
  {
    name: 'liputan6.com',
    href: 'https://www.liputan6.com/tekno/read/6295481/top-up-ff-termurah-2026-hemat-hingga-rp10700-per-paket-di-vexagame-7-skin-terbaik-buat-thr-ramadhan',
    logo: 'https://vexagame.com/_next/static/media/liputan6.2k_gz8hr4hvet.png',
  },
  {
    name: 'esportsku.com',
    href: 'https://esportsku.com/top-up-ff-termurah-2026-platform-1-paling-aman-terpercaya-di-indonesia-vexagame/',
    logo: 'https://vexagame.com/_next/static/media/esportsku.0-j7je5hjb5z2.png',
  },
  {
    name: 'sindonews.com',
    href: 'https://tekno.sindonews.com/read/1685529/207/5-kesalahan-top-up-ff-yang-sering-terjadi-dan-cara-menghindarinya-sebelum-terlambat-1773147838',
    logo: 'https://vexagame.com/_next/static/media/sindonews.3cg9wnwkbkedy.png',
  },
  {
    name: 'tempo.co',
    href: 'https://www.tempo.co/info-tempo/waspada-penipuan-top-up-free-fire-jelang-thr-kenali-5-ciri-platform-bermasalah-2120782',
    logo: 'https://vexagame.com/_next/static/media/tempo.04jnsao143aix.png',
  },
];

const WHY_ITEMS = [
  {
    title: 'Proses Kilat',
    desc: 'Pesanan diproses otomatis hitungan detik selama 24 jam',
    img: 'https://vexagame.com/img/frame/frame-process.png',
  },
  {
    title: 'Harga Terjangkau',
    desc: 'Harga yang kami tawarkan adalah terbaik dan bersaing',
    img: 'https://vexagame.com/img/frame/frame-price.png',
  },
  {
    title: 'Aman dan Legal',
    desc: 'Semua produk terjamin legal dan tidak ada resiko',
    img: 'https://vexagame.com/img/frame/frame-safe.png',
  },
  {
    title: 'Ratusan Produk Ready',
    desc: 'Tersedia berbagai ratusan tipe produk digital yang dapat dibeli',
    img: 'https://vexagame.com/img/frame/product-ready.webp',
  },
];

const JOKI_ITEMS = [
  {
    id: 86,
    name: 'Joki Rank Mobile Legends (MLBB)',
    slug: 'joki-rank-mobile-legends-mlbb',
    picture_url:
      'https://cdn.vexagame.com/production/images/Product/03e2811ec-8a4dd1ece-JOKI%20RANKED.webp',
  },
  {
    id: 139,
    name: 'Joki Gendong Mobile Legends (MLBB)',
    slug: 'joki-gendong-mobile-legends-mlbb',
    picture_url:
      'https://cdn.vexagame.com/production/images/Product/04204c3cd-8a3f0d053-JOKI%20GENDONG.webp',
  },
  {
    id: 149,
    name: 'Joki Classic Mobile Legends (MLBB)',
    slug: 'joki-classic-mobile-legends-mlbb',
    picture_url:
      'https://cdn.vexagame.com/production/images/Product/04c16a56f-8a2e8f798-JOKI%20CLASSIC.webp',
  },
  {
    id: 291,
    name: 'Joki Rank Paket Mobile Legends (MLBB)',
    slug: 'joki-rank-paket-mobile-legends-mlbb',
    picture_url:
      'https://cdn.vexagame.com/production/images/Product/061e429c5-8a1314c93-PAKET%20JOKI%20RANK.webp',
  },
];

const STICKY_TABS = [
  {
    id: 'akun',
    label: 'Akun',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/9a98c0da9-User.svg',
  },
  {
    id: 'game',
    label: 'Topup Game',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/9a24d8bc7-GameController.svg',
  },
  {
    id: 'topup-login',
    label: 'Topup Login',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/31d2e4683-9a24d8bc7-GameController.svg',
  },
  {
    id: 'voucher',
    label: 'Voucher',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/9b458657b-Voucher.svg',
  },
  {
    id: 'pulsa',
    label: 'Pulsa',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/9af4a4ca1-SimCard.svg',
  },
  {
    id: 'paket-data',
    label: 'Paket Data',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/80b4a6f00-paket-dat.svg',
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/b1c315968-entertainment.svg',
  },
  {
    id: 'joki',
    label: 'Joki',
    icon: 'https://cdn.vexagame.com/production/images/ProductCategory/9a803306e-icon-joki.webp',
  },
];

interface ProductSummary {
  id: number;
  name: string;
  slug: string;
  picture_url: string;
}

function ProductGridSection({
  id,
  title,
  iconSrc,
  items,
}: {
  id: string;
  title: string;
  iconSrc: string;
  items: readonly ProductSummary[];
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? items : items.slice(0, 12);

  return (
    <section id={id} className="scroll-mt-[144px]">
      <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-9 pb-3">
        <RibbonTitle title={title} iconSrc={iconSrc} />

        <div className="mt-12 gap-3 grid lg:grid-cols-6 md:grid-cols-4 grid-cols-2">
          {visibleItems.map((product) => {
            const targetHref = resolveProductHref(product.slug);
            return (
              <Link
                key={`${id}-${product.id}`}
                href={targetHref}
                className="bg-glassy rounded-xl px-4 pt-4 pb-7 border-2 border-[#EC1F3E] w-full vexa-topup-card"
              >
                <VexaImage
                  src={product.picture_url}
                  alt={`${product.name} Picture`}
                  className="w-full rounded-xl aspect-square object-cover"
                />
                <p className="mt-4 text-sm line-clamp-2 text-white">{product.name}</p>
              </Link>
            );
          })}
        </div>

        {items.length > 12 && (
          <div className="flex justify-center mt-6">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="px-4 py-2 cursor-pointer inline-flex shrink-0 text-sm gap-x-2 items-center hover:brightness-90 active:brightness-75 rounded-md text-white font-semibold"
              style={{
                boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 1.93px 19.29px #91071B',
                backgroundImage:
                  'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
              }}
            >
              {expanded ? 'Tampilkan Lebih Sedikit' : 'Tampilkan Semua'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomePage() {
  const { navigate } = useRouter();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('akun');

  // Live Flash Sale countdown
  const [secondsLeft, setSecondsLeft] = useState(() => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    return Math.max(3600, Math.floor((end.getTime() - now.getTime()) / 1000));
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 21600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto carousel banner
  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HOME_DATA.sliders.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleSliderClick = (link: string | null) => {
    if (!link) return;
    if (link.includes('beli-akun/free-fire')) navigate('/beli-akun/free-fire');
    else if (link.includes('beli-akun/roblox')) navigate('/beli-akun/roblox');
    else if (link.includes('beli-akun/point-blank')) navigate('/beli-akun/point-blank');
    else if (link.includes('akun')) navigate('/beli-akun/mobile-legends');
    else if (link.includes('mobile-legends')) navigate('/topup/mobile-legends');
    else if (link.includes('free-fire')) navigate('/topup/free-fire');
    else if (link.includes('/blog/')) {
      const slugPart = link.split('/blog/')[1];
      if (slugPart) navigate(`/blog/${slugPart}`);
    }
  };

  const scrollToCategory = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const prevSlideIdx = (slideIdx - 1 + HOME_DATA.sliders.length) % HOME_DATA.sliders.length;
  const nextSlideIdx = (slideIdx + 1) % HOME_DATA.sliders.length;

  const homeAccounts = [
    ...getAccountsByGame('mobile-legends').slice(0, 4).map((a) => ({ ...a, game: 'mobile-legends' as const })),
    ...getAccountsByGame('free-fire').slice(0, 2).map((a) => ({ ...a, game: 'free-fire' as const })),
    ...getAccountsByGame('e-football').slice(0, 1).map((a) => ({ ...a, game: 'e-football' as const })),
    ...getAccountsByGame('roblox').slice(0, 1).map((a) => ({ ...a, game: 'roblox' as const })),
    ...getAccountsByGame('point-blank').slice(0, 1).map((a) => ({ ...a, game: 'point-blank' as const })),
    ...getAccountsByGame('pubg-mobile').slice(0, 1).map((a) => ({ ...a, game: 'pubg-mobile' as const })),
  ];

  return (
    <div className="flow-root">
      {/* 1. Carousel Banner Promo Otomatis */}
      <section
        id="vexagame-slider"
        className="relative w-full overflow-hidden py-6 md:py-12"
      >
        <div className="relative mx-auto flex items-center justify-center gap-3 lg:gap-6 px-3">
          {/* Left Peeking Slide */}
          <div
            onClick={() => setSlideIdx(prevSlideIdx)}
            className="hidden md:block shrink-0 w-[260px] lg:w-[420px] xl:w-[560px] h-[240px] lg:h-[340px] rounded-xl overflow-hidden relative cursor-pointer transition-all"
          >
            <VexaImage
              src={HOME_DATA.sliders[prevSlideIdx].picture_url}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 rounded-xl bg-black opacity-60" />
          </div>

          {/* Center Active Slide */}
          <div className="relative shrink-0 w-full max-w-[95%] sm:max-w-[380px] lg:max-w-[906px] h-[162px] lg:h-[385px] rounded-xl overflow-hidden bg-[#140207]">
            <div
              onClick={() => handleSliderClick(HOME_DATA.sliders[slideIdx].link)}
              className="w-full h-full cursor-pointer"
            >
              <VexaImage
                src={HOME_DATA.sliders[slideIdx].picture_url}
                alt={HOME_DATA.sliders[slideIdx].title || `Promo VexaGame ${slideIdx + 1}`}
                className="w-full h-full object-cover sm:object-fill rounded-xl"
              />
            </div>

            <button
              type="button"
              aria-label="Slide sebelumnya"
              onClick={() => setSlideIdx(prevSlideIdx)}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-[#EC1F3E] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Slide berikutnya"
              onClick={() => setSlideIdx(nextSlideIdx)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-[#EC1F3E] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 px-2.5 py-1 rounded-full">
              {HOME_DATA.sliders.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-5 bg-[#EC1F3E]' : 'w-1.5 bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Peeking Slide */}
          <div
            onClick={() => setSlideIdx(nextSlideIdx)}
            className="hidden md:block shrink-0 w-[260px] lg:w-[420px] xl:w-[560px] h-[240px] lg:h-[340px] rounded-xl overflow-hidden relative cursor-pointer transition-all"
          >
            <VexaImage
              src={HOME_DATA.sliders[nextSlideIdx].picture_url}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 rounded-xl bg-black opacity-60" />
          </div>
        </div>
      </section>

      {/* 2. Flash Sale (Persis tata letak asli VexaGame) */}
      <section className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-visible px-4 md:px-8 2xl:px-3">
        <RibbonTitle
          title="Flash Sale"
          iconSrc="https://vexagame.com/flash-sale-blitz.webp"
          rightSlot={
            <div
              className="font-semibold tabular-nums h-[18px] lg:h-8 flex text-[9px] lg:text-base items-center px-2 lg:px-4 rounded-sm text-white"
              style={{
                background:
                  'linear-gradient(103.06deg, #F3491B -8.3%, #F3491B 19.29%, #FDB37F 51.87%, #EC1F3E 82.25%, #EC1F3E 116.43%)',
              }}
            >
              {hours}:{mins}:{secs}
            </div>
          }
        />

        <div className="md:pt-10 pt-5 flex gap-[18px] overflow-x-auto scrollbar-hide">
          {HOME_DATA.flashSales.map((fs) => (
            <div
              key={fs.id}
              className="w-[261px] lg:w-[375px] h-[100px] lg:h-[146px] shrink-0"
            >
              <Link
                href={`/topup/${fs.product_slug}?product_item_id=${fs.id}`}
                className="relative overflow-hidden py-4 px-2 block h-full rounded-[10px] border border-[#F3491B]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-[length:100%_auto] bg-no-repeat"
                  style={{
                    backgroundImage: fs.cover_url ? `url(${fs.cover_url})` : 'none',
                  }}
                />
                <div className={`absolute inset-0 ${fs.cover_url ? 'bg-black/85' : 'bg-black/60'}`} />

                <div className="flex gap-5 relative z-20">
                  <div className="relative shrink-0">
                    <VexaImage
                      src={fs.picture_url}
                      alt={fs.item_name}
                      className="rounded-md lg:rounded-[10px] w-[62px] h-[62px] lg:w-[90px] lg:h-[90px] object-cover"
                    />
                    <div
                      className="relative rounded-xs py-1 lg:px-3 font-semibold text-[6px] lg:text-[10px] text-center w-[48px] lg:w-[70px] mx-auto -top-2 text-white"
                      style={{
                        background:
                          'linear-gradient(103.06deg, #F3491B -8.3%, #F3491B 19.29%, #FDB37F 51.87%, #EC1F3E 82.25%, #EC1F3E 116.43%)',
                      }}
                    >
                      {fs.discount_percentage}% OFF
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] lg:text-sm text-[#9E9E9E] truncate">
                      {fs.product_name}
                    </p>
                    <p className="mt-1 text-sm lg:text-lg font-semibold leading-none text-white truncate">
                      {fs.item_name}
                    </p>
                    <div className="lg:mt-2 flex items-center gap-1 tabular-nums">
                      <span className="text-[8px] lg:text-[10px] line-through text-white/75">
                        {formatRupiah(fs.original_price)}
                      </span>
                      <strong className="text-[#FF6920] text-[10px] lg:text-sm font-semibold">
                        {formatRupiah(fs.flash_sale_price)}
                      </strong>
                    </div>
                    <p className="mt-1 font-semibold text-[9px] lg:text-xs text-white tabular-nums">
                      Sisa Stok: {fs.flash_sale_stock.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Tab Navigasi Kategori Sticky */}
      <div
        className="sticky top-[72px] lg:top-[90px] z-30 transition-colors duration-300 backdrop-blur-md mt-4"
        style={{ background: 'rgba(47, 40, 40, 0.76)' }}
      >
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3">
          <section className="flex my-4 overflow-x-auto whitespace-nowrap gap-x-2 items-stretch scrollbar-hide py-1 px-1">
            {STICKY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToCategory(tab.id)}
                  className={`bg-glassy hover-glassy inline-flex items-center h-fit px-3 py-1 rounded-full text-sm border flex-shrink-0 cursor-pointer transition-colors ${
                    isActive ? 'border-[#F75A0E] text-white' : 'border-[#EC1F3E] text-white/95'
                  }`}
                >
                  <VexaImage
                    src={tab.icon}
                    alt={`${tab.label} Icon`}
                    className="w-6 h-6 inline mr-2 object-contain"
                  />
                  {tab.label}
                </button>
              );
            })}
          </section>
        </div>
      </div>

      {/* 4. Bagian "Beli Akun" Geser Samping (Kartu polos identik situs asli) */}
      <section id="akun" className="scroll-mt-[144px]">
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 md:mt-12 mt-6">
          <RibbonTitle
            title="Beli Akun"
            iconSrc="https://vexagame.com/icon-user.webp"
          />

          <div className="flex gap-x-4 overflow-x-auto overflow-hidden py-6 items-stretch scrollbar-hide">
            {homeAccounts.map((acc) => (
              <div
                key={`${acc.game}-${acc.code}`}
                className="md:w-[350px] w-[300px] flex-shrink-0"
              >
                <Link
                  href={`/beli-akun/${acc.game}/${acc.slug}`}
                  className="bg-glassy hover-glassy px-3 py-3 sm:px-5 sm:py-4 rounded-md border border-[#EC1F3E] w-full h-full block"
                >
                  <VexaImage
                    src={acc.picture_url}
                    alt={acc.title}
                    className="rounded-md w-full h-auto aspect-square object-cover"
                  />
                  <h3 className="mt-3 text-sm sm:text-base md:text-lg font-semibold text-white">
                    {acc.title}
                  </h3>
                  <p className="text-xs my-2 font-semibold text-[#FF2F4E] line-through tabular-nums">
                    {acc.original_price}
                  </p>
                  <p className="text-sm sm:text-base md:text-lg font-semibold text-white tabular-nums">
                    {acc.total_price}
                  </p>
                </Link>
              </div>
            ))}
          </div>

          <Link href="/produk?category=akun" className="block mx-auto mt-5 w-fit cursor-pointer">
            <span
              className="px-4 py-2 cursor-pointer shrink-0 text-sm inline-flex items-center hover:brightness-90 active:brightness-75 rounded-md mx-auto text-white font-semibold"
              style={{
                boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 1.93px 19.29px #91071B',
                backgroundImage:
                  'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
              }}
            >
              Tampilkan Semua
            </span>
          </Link>
        </div>
      </section>

      {/* 5. Grid Kartu Produk Game & Kategori Lainnya */}
      <ProductGridSection
        id="game"
        title="Topup Game"
        iconSrc="https://cdn.vexagame.com/production/images/ProductCategory/9a24d8bc7-GameController.svg"
        items={HOME_DATA.topUpGame}
      />

      <ProductGridSection
        id="topup-login"
        title="Topup Login"
        iconSrc="https://cdn.vexagame.com/production/images/ProductCategory/31d2e4683-9a24d8bc7-GameController.svg"
        items={HOME_DATA.topUpLogin}
      />

      <ProductGridSection
        id="voucher"
        title="Voucher"
        iconSrc="https://cdn.vexagame.com/production/images/ProductCategory/9b458657b-Voucher.svg"
        items={HOME_DATA.voucher}
      />

      <ProductGridSection
        id="pulsa"
        title="Pulsa"
        iconSrc="https://cdn.vexagame.com/production/images/ProductCategory/9af4a4ca1-SimCard.svg"
        items={HOME_DATA.pulsa}
      />

      <ProductGridSection
        id="paket-data"
        title="Paket Data"
        iconSrc="https://cdn.vexagame.com/production/images/ProductCategory/80b4a6f00-paket-dat.svg"
        items={HOME_DATA.paketData}
      />

      <ProductGridSection
        id="entertainment"
        title="Entertainment"
        iconSrc="https://cdn.vexagame.com/production/images/ProductCategory/b1c315968-entertainment.svg"
        items={HOME_DATA.entertainment}
      />

      <ProductGridSection
        id="joki"
        title="Joki"
        iconSrc="https://vexagame.com/icon-joki.webp"
        items={JOKI_ITEMS}
      />

      {/* 6. Mengapa Beli di VexaGame? */}
      <div className="overflow-hidden">
        <div
          id="benefit"
          className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 py-5 mt-12 overflow-visible"
        >
          <section className="bg-[#1B0209] relative rounded-xl">
            <VexaImage
              src="https://vexagame.com/icon/vexa-icon.svg"
              alt="vexa-icon"
              className="hidden sm:block absolute -left-9 -top-7 w-[123px] h-[123px] pointer-events-none"
            />
            <VexaImage
              src="https://vexagame.com/icon/vexa-icon-white.svg"
              alt="vexa white icon"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-5 pointer-events-none"
            />
            <div className="container mx-auto px-4 md:px-0 py-16">
              <div className="mb-12 flex flex-wrap justify-center">
                <div className="w-full text-center">
                  <h3 className="font-bold text-3xl mb-3">Mengapa beli di vexagame ?</h3>
                </div>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 grid-cols-1 gap-10">
                {WHY_ITEMS.map((item) => (
                  <div key={item.title} className="col-span-1 text-center md:py-16 py-0 px-8 z-10">
                    <VexaImage
                      src={item.img}
                      alt={item.title}
                      className="h-32 w-auto mx-auto block mb-6 object-contain"
                    />
                    <h3 className="mb-4 font-bold text-lg">{item.title}</h3>
                    <p className="text-sm leading-6 text-white/90">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <VexaImage
              src="https://vexagame.com/character/princess-chara-1.webp"
              alt="princess chara"
              className="hidden lg:block absolute -bottom-8 -right-16 w-[190px] h-[190px] object-contain pointer-events-none"
            />
          </section>
        </div>
      </div>

      {/* 7. Artikel Terbaru (Grid layout identik situs asli) */}
      <section
        id="blog"
        className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-12 scroll-mt-24"
      >
        <RibbonTitle
          title="Artikel Terbaru"
          variant="slim"
          iconSrc="https://vexagame.com/icon/newspaper.svg"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_DATA.blogs.map((blog) => {
            const excerptText = stripHtml(blog.content || '');
            return (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="group block h-full w-full rounded-lg border border-[#EC1F3E] bg-neutral-950/90 p-2 transition-colors hover:bg-neutral-900 sm:p-3"
              >
                <VexaImage
                  src={typeof blog.cover_url === 'string' ? blog.cover_url : blog.cover_url?.guid}
                  alt={blog.title}
                  className="w-full rounded-md h-[180px] object-cover transition-transform duration-200 group-hover:scale-[1.01] sm:h-[200px]"
                />
                <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-white group-hover:text-[#FF8068] sm:text-base">
                  {blog.title}
                </h3>
                {excerptText && (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-300 sm:text-[13px]">
                    {excerptText}
                  </p>
                )}
                <time className="mt-2.5 block text-xs text-gray-300">
                  {formatDateId(blog.post_date)}
                </time>
              </Link>
            );
          })}
        </div>

        <Link
          href="/blog"
          className="mx-auto mt-7 flex min-h-11 w-fit items-center justify-center rounded-md vexa-btn-gradient px-6 text-sm font-semibold text-white hover:brightness-90 active:brightness-75"
        >
          Semua artikel
        </Link>
      </section>

      {/* 8. Testimoni (2 Kolom identik situs asli) */}
      <section
        id="testimony"
        className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 my-12"
      >
        <RibbonTitle
          title="Testimoni"
          iconSrc="https://vexagame.com/icon/star.svg"
        />

        <div className="mt-12 flex flex-wrap justify-between gap-y-4">
          {HOME_DATA.testimonials.map((t, idx) => (
            <div
              key={idx}
              className="basis-full md:basis-[calc(50%-10px)] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(153,153,153,0.2)_100%)] border-2 border-[#EC1F3E] rounded-lg p-6 text-left"
            >
              <div className="flex items-center gap-x-3">
                <VexaImage
                  src={t.picture_url}
                  alt={t.name}
                  className="w-[35px] h-[35px] rounded-full object-cover shrink-0"
                />
                <div className="flex items-center gap-x-2 ml-2">
                  {t.social_links?.instagram && (
                    <a
                      aria-label={`${t.name} Instagram`}
                      href={t.social_links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#F75A0E] text-xs font-semibold"
                    >
                      IG
                    </a>
                  )}
                  {t.social_links?.tiktok && (
                    <a
                      aria-label={`${t.name} TikTok`}
                      href={t.social_links.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#F75A0E] text-xs font-semibold"
                    >
                      TT
                    </a>
                  )}
                  {t.social_links?.youtube && (
                    <a
                      aria-label={`${t.name} YouTube`}
                      href={t.social_links.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#F75A0E] text-xs font-semibold"
                    >
                      YT
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center mt-3 gap-x-2 flex-wrap">
                <h3 className="text-xl font-semibold text-white">{t.name}</h3>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#ffd700] fill-[#ffd700]" />
                  ))}
                </div>
              </div>

              <div
                className="mt-3 text-base font-normal text-white vexa-rich-text"
                dangerouslySetInnerHTML={{ __html: t.review }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 9. Liputan Media */}
      <section
        id="media-presence"
        className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 my-12"
      >
        <RibbonTitle
          title="Liputan Media"
          iconSrc="https://vexagame.com/icon/newspaper.svg"
        />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-6">
          {MEDIA_OUTLETS.map((m) => (
            <a
              key={m.name}
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full z-10 flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(153,153,153,0.2)_100%)] border-2 border-[#EC1F3E] rounded-lg p-3 sm:p-6 h-16 sm:h-24"
            >
              <VexaImage
                src={m.logo}
                alt={m.name}
                fallbackLabel={m.name}
                className="max-h-6 sm:max-h-10 w-full object-contain"
              />
            </a>
          ))}
        </div>
      </section>

      {/* 10. FAQ Interaktif */}
      <section
        id="faq"
        className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-3 mt-12 md:mt-24 scroll-mt-24"
      >
        <RibbonTitle
          title="FAQ"
          iconSrc="https://vexagame.com/icon/question.svg"
        />

        <div className="grid md:grid-cols-2 grid-cols-1 justify-between mt-9 gap-4">
          <h3 className="font-bold md:text-5xl text-2xl leading-[130%]">
            Punya Pertanyaan? <br /> Kami Punya <br />{' '}
            <span className="text-[#F75A0E]">Jawabannya</span>
          </h3>
          <div className="mb-4 space-y-2 faq-content-body">
            <FaqAccordion items={HOME_DATA.homeFaqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
