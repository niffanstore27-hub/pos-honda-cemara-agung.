# POS Honda Cemara Agung — Premium Website

Starter website Next.js untuk POS Honda Cemara Agung. Dibuat responsif untuk desktop dan Android.

## Isi saat ini
- Homepage premium Honda red/black/white
- Katalog motor dengan pencarian dan filter
- Kartu promo
- Simulasi kredit ilustratif
- Alur pembelian, profil, FAQ, kontak
- Tombol WhatsApp
- Halaman pratinjau dashboard admin di `/admin`

## PENTING: ganti data sebelum dipublikasikan
Buka `app/page.tsx` dan ubah:
- `WA_NUMBER`: nomor WhatsApp resmi dalam format internasional tanpa tanda +, contoh `62812xxxxxxx`.
- Nama, DP, deskripsi, model, alamat dan area layanan sesuai data dealer.
- Gambar katalog saat ini adalah gambar ilustrasi umum, bukan foto resmi tiap model Honda. Ganti dengan foto produk yang diizinkan/akurat.

Harga dan DP pada website adalah contoh konsep. Simulasi cicilan adalah hitungan ilustratif, bukan penawaran pembiayaan resmi. Jangan gunakan untuk janji cicilan aktual.

## Jalankan lokal
Butuh Node.js 20.9+ (disarankan Node.js 22):
```bash
npm install
npm run dev
```
Buka http://localhost:3000

## Deploy ke Vercel via GitHub
1. Buat akun GitHub dan Vercel.
2. Upload isi folder proyek ini ke repository GitHub baru.
3. Di Vercel pilih Add New → Project → Import repository.
4. Framework akan terdeteksi sebagai Next.js. Gunakan pengaturan default lalu Deploy.
5. Setelah deploy, buka URL `.vercel.app`.

Panduan resmi: https://vercel.com/docs/frameworks/full-stack/nextjs

## Status fitur admin
Halaman `/admin` saat ini hanya UI demo. Belum ada autentikasi, database, penyimpanan leads, maupun CRUD katalog/promo. Tahap lanjutan memerlukan Supabase (atau database setara), login admin, aturan akses dan kebijakan privasi sebelum menerima data pribadi konsumen.
