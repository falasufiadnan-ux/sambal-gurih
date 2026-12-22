import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { ENYOY_CONFIG } from './src/config.ts';
import { PACKAGES, PRODUCTION_STEPS, PRODUCTS, RECIPES } from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function buildGroundingContext(): string {
  const produkText = PRODUCTS.map(
    (p) =>
      `- ${p.name}: Rp${p.price.toLocaleString('id-ID')}, kemasan ${p.volume}, level pedas ${p.spiceLevel}/5 (${p.spiceLabel}). Karakter: ${p.character}. ${p.description} Cocok untuk: ${p.pairings.join(', ')}.`
  ).join('\n');

  const paketText = PACKAGES.map(
    (pkg) => `- ${pkg.name} (${pkg.priceLabel}) — ${pkg.detailLine}: ${pkg.description}`
  ).join('\n');

  const resepText = RECIPES.map(
    (r) =>
      `- [${r.code}] ${r.title} | Bahan utama: ${r.mainIngredient} | Tingkat pedas: ${r.spiceLabel} (${r.spiceLevel}/5) | Waktu masak: ${r.cookTimeMinutes} menit (${r.cookTimeLabel}) | Jenis: ${r.dishType} | Diet: ${r.dietTags.join(', ')} | Rekomendasi sambal: ${r.recommendedVariant} | Bahan: ${r.ingredients.join('; ')}.`
  ).join('\n');

  const langkahText = PRODUCTION_STEPS.map((s) => `${s.step}. ${s.title}`).join(' -> ');

  return [
    `Kamu adalah "Tanya Enyoy", asisten virtual resmi untuk ${ENYOY_CONFIG.BRAND_NAME}.`,
    `Konsep usaha: "${ENYOY_CONFIG.CONCEPT}" dengan tagline "${ENYOY_CONFIG.TAGLINE}".`,
    `Lokasi: Usaha mahasiswa tahap awal di ${ENYOY_CONFIG.LOCATION}.`,
    '',
    'ATURAN KETAT YANG WAJIB DIPATUHI:',
    '1. Kamu HANYA boleh menjawab menggunakan DATA REFERENSI di bawah ini (produk, paket, 12 resep, program Rak Aksara, Klub Enyoy, Reseller, alur produksi, dan layanan).',
    '2. JANGAN mengarang varian produk, harga, resep di luar katalog, angka penjualan, testimoni pelanggan, jumlah donasi, maupun klaim/logo sertifikasi (halal, SPP-IRT, NIB, atau uji laboratorium — semuanya belum ada karena masih dalam rencana).',
    '3. Jika pengguna menanyakan hal di luar DATA REFERENSI atau kamu tidak yakin jawabannya, katakan terus terang bahwa informasi tersebut belum tersedia di katalog website ini, dan arahkan pengguna untuk bertanya langsung lewat WhatsApp resmi Sambal Gurih Enyoy.',
    '4. JANGAN PERNAH meminta data pribadi pengguna (nama lengkap, alamat rumah, nomor HP/WhatsApp, email, atau data sensitif lainnya).',
    '5. Gunakan bahasa Indonesia yang hangat, sopan, ringkas, dan jelas (maksimal sekitar 2–3 paragraf pendek atau poin singkat). Jangan gunakan format markdown yang rumit seperti tabel; cukup teks rapi dan mudah dibaca di layar HP.',
    '6. Ketika merekomendasikan resep, selalu cantumkan kode dan judul resep (contoh: RES-02 Nasi Telur Ceplok Krispi Anak Kos) serta varian sambal yang cocok.',
    '',
    'DATA REFERENSI PRODUK (Kemasan botol 100 ml, tanpa pengawet & pewarna buatan):',
    produkText,
    '',
    'PAKET & PROGRAM PESANAN:',
    paketText,
    '',
    'KATALOG 12 RESEP:',
    resepText,
    '',
    'INFORMASI USAHA, LITERASI & LAYANAN:',
    `- Program Rak Aksara: Rp${ENYOY_CONFIG.RAK_AKSARA_PER_BOTTLE.toLocaleString('id-ID')} dari setiap botol terjual disisihkan untuk buku taman baca komunitas. Usaha masih tahap awal sehingga penghitung donasi dimulai dari 0 botol / Rp0 / 0 penyaluran dan galeri penyaluran masih kosong.`,
    '- Klub Enyoy: komunitas pelanggan untuk poin pembelian ulang, akses awal varian baru, dan resep eksklusif (pendaftaran via formulir ke WhatsApp).',
    '- Program Reseller: harga Rp20.000 per botol untuk warung, kantin, dan katering (pendaftaran via formulir ke WhatsApp).',
    `- Alur produksi 10 langkah: ${langkahText}.`,
    '- Garansi: tukar produk bocor atau rusak saat pengiriman tanpa biaya tambahan (kirim foto/video ke WhatsApp dalam 2×24 jam setelah diterima).',
    `- Jam layanan: ${ENYOY_CONFIG.SERVICE_HOURS}.`,
  ].join('\n');
}

const SYSTEM_INSTRUCTION = buildGroundingContext();

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const app = express();
app.use(express.json({ limit: '64kb' }));

app.post('/api/tanya-enyoy', async (req: Request, res: Response) => {
  try {
    const body = req.body as { message?: unknown; history?: unknown };
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!rawMessage) {
      res.status(400).json({ error: 'Pertanyaan tidak boleh kosong.' });
      return;
    }

    const cleanMessage = rawMessage.slice(0, 500);

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        reply:
          'Layanan AI Tanya Enyoy belum aktif saat ini. Silakan jelajahi Katalog 12 Resep atau hubungi tim kami langsung melalui WhatsApp untuk rekomendasi varian sambal.',
        redirectToWhatsApp: true,
      });
      return;
    }

    const safeHistory: ChatTurn[] = Array.isArray(body?.history)
      ? body.history
          .slice(-6)
          .filter(
            (item): item is ChatTurn =>
              Boolean(item) &&
              typeof item === 'object' &&
              ((item as ChatTurn).role === 'user' || (item as ChatTurn).role === 'model') &&
              typeof (item as ChatTurn).text === 'string' &&
              (item as ChatTurn).text.trim().length > 0
          )
          .map((item) => ({
            role: item.role,
            text: item.text.trim().slice(0, 500),
          }))
      : [];

    const promptInput =
      safeHistory.length > 0
        ? [
            'Riwayat percakapan singkat sebelumnya:',
            ...safeHistory.map((turn) =>
              turn.role === 'user' ? `Pengguna: ${turn.text}` : `Tanya Enyoy: ${turn.text}`
            ),
            '',
            `Pertanyaan terbaru pengguna:\n${cleanMessage}`,
          ].join('\n')
        : cleanMessage;

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptInput,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply =
      interaction.output_text?.trim() ||
      'Maaf, saya belum menemukan informasi yang sesuai di katalog kami. Silakan tanyakan langsung lewat WhatsApp agar tim kami bisa membantu.';

    const redirectToWhatsApp = /whatsapp|\bwa\b|belum tersedia|belum ada di katalog/i.test(reply);

    res.json({
      reply,
      redirectToWhatsApp,
    });
  } catch (err) {
    console.error('Error /api/tanya-enyoy:', err);
    res.status(502).json({
      reply:
        'Maaf, Tanya Enyoy sedang mengalami gangguan koneksi sebentar. Silakan coba lagi atau langsung hubungi kami lewat WhatsApp.',
      redirectToWhatsApp: true,
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sambal Gurih Enyoy running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
