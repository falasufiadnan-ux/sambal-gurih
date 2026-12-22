import { FormEvent, useEffect, useRef, useState } from 'react';
import { Lock, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppLink } from '../config';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  redirectToWhatsApp?: boolean;
  isError?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Halo! Saya Tanya Enyoy. Ceritakan bahan masak yang ada di rumah atau tingkat pedas yang kamu suka, nanti saya bantu rekomendasikan varian sambal dan resep dari katalog kami.',
};

const QUICK_PROMPTS = [
  'Di kos cuma ada telur dan mi, cocoknya sambal apa dan resep mana?',
  'Saya suka pedas tajam untuk gorengan dan bakso, pilih varian apa?',
  'Ada resep vegetarian yang bisa dimasak di bawah 15 menit?',
  'Apa bedanya Paket 3 Varian dan Paket Enyoy Bulanan?',
];

export function TanyaEnyoyPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const waHelpUrl = buildWhatsAppLink(
    'Halo Sambal Gurih Enyoy, saya ingin bertanya langsung seputar varian sambal atau resep.'
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const cleanText = rawText.trim();
    if (!cleanText || loading) return;

    const historyPayload = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: cleanText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/tanya-enyoy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleanText,
          history: historyPayload,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        redirectToWhatsApp?: boolean;
        error?: string;
      };

      if (!response.ok && !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'model',
            text:
              data.error ||
              'Maaf, Tanya Enyoy sedang tidak bisa merespons. Silakan hubungi tim kami lewat WhatsApp.',
            redirectToWhatsApp: true,
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'model',
          text:
            data.reply ||
            'Maaf, saya belum menemukan jawabannya di katalog ini. Silakan hubungi kami langsung lewat WhatsApp.',
          redirectToWhatsApp: Boolean(data.redirectToWhatsApp),
          isError: !response.ok,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net-${Date.now()}`,
          role: 'model',
          text: 'Koneksi sedang terputus. Silakan coba lagi sebentar atau hubungi kami langsung lewat WhatsApp.',
          redirectToWhatsApp: true,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
      <header className="mb-6">
        <p className="text-xs font-semibold text-[#2E7D32] mb-2">Asisten Katalog AI</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#8B1A10] mb-2">
          Tanya Enyoy
        </h1>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed max-w-2xl">
          Tanya rekomendasi varian sambal dan resep berdasarkan selera pedas atau bahan yang ada
          di rumah. Jawaban dibatasi hanya dari data produk dan 12 resep di website ini.
        </p>
      </header>

      <section className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] overflow-hidden flex flex-col">
        {/* Catatan Privasi */}
        <div className="px-4 py-3 bg-[#E9F3EA] border-b border-[#CFE3D1] flex items-start gap-2.5 text-xs text-[#1F5B23] leading-relaxed">
          <Lock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Privasi terjaga: Tanya Enyoy tidak meminta data pribadi apa pun (nama, alamat, nomor
            telepon, atau email). Jika informasi belum tersedia di katalog, Anda akan diarahkan ke
            WhatsApp.
          </span>
        </div>

        {/* Area Percakapan */}
        <div
          className="p-4 md:p-5 space-y-4 min-h-[300px] max-h-[460px] overflow-y-auto bg-[#FFF6E9]"
          aria-live="polite"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] md:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#8B1A10] text-[#FFFBF4] rounded-br-sm'
                    : msg.isError
                    ? 'bg-[#FBE9E7] border border-[#E6B8B3] text-[#5E110A] rounded-bl-sm'
                    : 'bg-[#FFFBF4] border border-[#E6D3BC] text-[#241410] rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
                {msg.redirectToWhatsApp && (
                  <a
                    href={waHelpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 min-h-[40px] px-4 py-2 rounded-lg bg-[#2E7D32] text-[#FFFBF4] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#1F5B23] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    Lanjut ke WhatsApp
                  </a>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm px-4 py-3 bg-[#FFFBF4] border border-[#E6D3BC] text-sm text-[#664D43]">
                Mencocokkan pertanyaan dengan katalog produk & resep...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Pilihan Pertanyaan Cepat */}
        <div className="px-4 py-3 bg-[#FFFBF4] border-t border-[#E6D3BC] flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={loading}
              onClick={() => void sendMessage(prompt)}
              className="px-3 py-1.5 min-h-[36px] rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/70 text-xs font-medium text-[#8B1A10] hover:bg-[#F5E1C8] disabled:opacity-50 transition-colors text-left"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Form Kirim Pesan */}
        <form
          onSubmit={handleSubmit}
          className="p-3 md:p-4 bg-[#FFFBF4] border-t border-[#E6D3BC] flex items-center gap-2.5"
        >
          <label htmlFor="chat-input" className="sr-only">
            Tulis pertanyaan untuk Tanya Enyoy
          </label>
          <input
            id="chat-input"
            type="text"
            maxLength={500}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Contoh: Di rumah ada tempe dan tahu, cocok sambal apa?"
            disabled={loading}
            className="flex-1 min-h-[46px] px-3.5 py-2.5 rounded-xl border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410] placeholder:text-[#8E7366] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#70140C] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>Kirim</span>
          </button>
        </form>
      </section>
    </div>
  );
}
