import React, { useState } from 'react';
import { MessageCircle, Send, X, Headphones } from 'lucide-react';
import { VexaImage } from './VexaImage';

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="w-64 rounded-2xl border-2 border-[#EC1F3E] bg-[#1B0209] p-4 shadow-2xl">
          <div className="flex items-center justify-between pb-2.5 border-b border-white/15">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-[#F75A0E]" />
              <span className="text-xs font-extrabold text-white">CS VexaGame 24/7</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded hover:bg-white/10 cursor-pointer"
              aria-label="Tutup kontak"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-white/75 mt-2.5 leading-relaxed">
            Butuh bantuan top-up, kendala pesanan, atau mau jual akun? Hubungi admin resmi kami:
          </p>
          <div className="mt-3 space-y-2">
            <a
              href="https://wa.me/6285385104907"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp CS Resmi</span>
            </a>
            <a
              href="https://t.me/vexagame_cs"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Telegram CS</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Hubungi CS VexaGame"
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full hover:scale-105 active:scale-95 transition-transform cursor-pointer drop-shadow-[0_4px_20px_rgba(236,31,62,0.65)]"
      >
        <VexaImage
          src="https://vexagame.com/vexagame-contact.webp"
          alt="CS VexaGame"
          fallbackLabel="CS 24/7"
          className="w-full h-full object-contain rounded-full"
        />
      </button>
    </div>
  );
}
