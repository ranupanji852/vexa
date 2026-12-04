import React from 'react';
import { ChevronRight, ShieldCheck, FileText, Users, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { RibbonTitle } from '../components/RibbonTitle';

type InfoPageType =
  | 'tentang-kami'
  | 'syarat-dan-ketentuan'
  | 'kebijakan-privasi'
  | 'reseller'
  | 'affiliate';

export function InfoPage({ slug }: { slug: InfoPageType }) {
  const pageConfig: Record<
    InfoPageType,
    {
      title: string;
      ribbon: string;
      icon: React.ReactNode;
      sections: { heading: string; body: string[] }[];
    }
  > = {
    'tentang-kami': {
      title: 'Tentang VexaGame',
      ribbon: 'Tentang Kami',
      icon: <ShieldCheck className="w-6 h-6 lg:w-8 lg:h-8 text-white" />,
      sections: [
        {
          heading: 'PT VEXA DIGITAL SOLUTIONS',
          body: [
            'VexaGame adalah platform top-up game, voucher digital, pulsa, serta layanan jual beli akun game resmi di Indonesia yang dikelola oleh PT VEXA DIGITAL SOLUTIONS.',
            'Kami terdaftar dan diawasi oleh Komdigi serta Penyelenggara Sistem Elektronik (PSE), menghadirkan pengalaman transaksi otomatis 24/7 dengan harga terjangkau dan pengiriman dalam hitungan detik.',
          ],
        },
        {
          heading: 'Komitmen Keamanan & Garansi',
          body: [
            'Seluruh produk top-up Mobile Legends, Free Fire, maupun game populer lainnya bersumber dari distributor resmi dan legal 100% bebas risiko banned.',
            'Khusus transaksi akun Mobile Legends, setiap listing dilengkapi pemeriksaan ketat Anti Hackback & Garansi Refull 31 Hari dengan dukungan tim CS aktif 24 jam penuh.',
          ],
        },
      ],
    },
    'syarat-dan-ketentuan': {
      title: 'Syarat & Ketentuan Layanan',
      ribbon: 'Syarat & Ketentuan',
      icon: <FileText className="w-6 h-6 lg:w-8 lg:h-8 text-white" />,
      sections: [
        {
          heading: '1. Ketentuan Umum Transaksi',
          body: [
            'Pengguna wajib memastikan kesesuaian Player ID, Zone ID, maupun nomor tujuan sebelum menyelesaikan pembayaran. Kesalahan input ID oleh pembeli di luar tanggung jawab sistem setelah transaksi diproses otomatis.',
            'Pembayaran hanya dianggap sah apabila dilakukan melalui kanal resmi yang tertera pada halaman checkout VexaGame.',
          ],
        },
        {
          heading: '2. Kebijakan Pengembalian & Garansi Akun',
          body: [
            'Apabila terjadi kendala jaringan dari pihak penerbit game sehingga diamond/item belum masuk dalam 15 menit setelah pembayaran terkonfirmasi, pembeli dapat melapor ke CS WhatsApp/Telegram resmi dengan menyertakan nomor invoice.',
            'Garansi akun Mobile Legends berlaku sesuai syarat Anti Hackback selama pembeli menjaga kerahasiaan data akun dan mengikuti panduan pengamanan pasca serah terima.',
          ],
        },
      ],
    },
    'kebijakan-privasi': {
      title: 'Kebijakan Privasi Pengguna',
      ribbon: 'Kebijakan Privasi',
      icon: <ShieldCheck className="w-6 h-6 lg:w-8 lg:h-8 text-white" />,
      sections: [
        {
          heading: 'Perlindungan Data Transaksi',
          body: [
            'VexaGame hanya mengumpulkan informasi minimal yang diperlukan untuk pemrosesan pesanan (seperti Player ID, Zone ID, email invoice, dan nomor WhatsApp notifikasi status pesanan).',
            'Data transaksi disimpan secara terenkripsi dan tidak diperjualbelikan maupun dibagikan kepada pihak ketiga di luar kebutuhan verifikasi pembayaran resmi.',
          ],
        },
      ],
    },
    reseller: {
      title: 'Program Reseller VexaGame',
      ribbon: 'Reseller Resmi',
      icon: <Users className="w-6 h-6 lg:w-8 lg:h-8 text-white" />,
      sections: [
        {
          heading: 'Keuntungan Bergabung sebagai Reseller',
          body: [
            'Dapatkan harga khusus grosir untuk ratusan produk top-up game, voucher hiburan, pulsa, hingga paket data dengan sistem API & panel otomatis 24 jam.',
            'Tanpa biaya pendaftaran bulanan, cocok untuk pemilik konter pulsa, streamer gaming, maupun komunitas esports di seluruh Indonesia.',
          ],
        },
      ],
    },
    affiliate: {
      title: 'Program Affiliate & Creator',
      ribbon: 'Affiliate VexaGame',
      icon: <Sparkles className="w-6 h-6 lg:w-8 lg:h-8 text-white" />,
      sections: [
        {
          heading: 'Dapatkan Komisi dari Setiap Transaksi',
          body: [
            'Bagikan tautan top-up VexaGame ke komunitas gaming, TikTok, YouTube, atau Instagram milikmu dan nikmati komisi langsung setiap kali pengikutmu melakukan pembelian diamond atau akun.',
          ],
        },
      ],
    },
  };

  const data = pageConfig[slug];

  return (
    <div className="container relative z-10 mx-auto w-full max-w-screen-lg px-4 md:px-8 pt-6 pb-16">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="flex items-center text-xs sm:text-sm">
          <li className="flex items-center">
            <Link href="/" className="text-[#FF0047] font-semibold hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-1.5 text-white/60" />
          </li>
          <li className="text-white font-semibold">{data.ribbon}</li>
        </ol>
      </nav>

      <RibbonTitle title={data.ribbon} iconNode={data.icon} />

      <div className="mt-6 rounded-2xl border-2 border-[#EC1F3E] vexa-panel p-5 sm:p-8 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{data.title}</h1>

        {data.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2.5 border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
            <h2 className="text-base sm:text-lg font-bold text-[#F75A0E]">{sec.heading}</h2>
            {sec.body.map((paragraph, i) => (
              <p key={i} className="text-sm text-white/85 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3">
          <Link
            href="/produk"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg vexa-btn-gradient text-xs sm:text-sm font-bold text-white hover:brightness-110"
          >
            <span>Lihat Katalog Produk</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://wa.me/6285385104907"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-glassy hover-glassy border border-[#EC1F3E] text-xs sm:text-sm font-bold text-white"
          >
            <span>Hubungi CS VexaGame</span>
          </a>
        </div>
      </div>
    </div>
  );
}
