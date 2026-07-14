# Aplikasi Absensi Kegiatan

Aplikasi daftar hadir multi-kegiatan berbasis Next.js + Supabase, siap deploy ke Vercel.

- Halaman publik: lihat daftar kegiatan & isi form absensi manual (nama, no HP, email, catatan)
- Halaman admin (login): buat kegiatan baru, salin link absensi, lihat rekap kehadiran, export CSV

## 1. Setup Database di Supabase

1. Buat project baru di https://supabase.com
2. Buka **SQL Editor** → jalankan seluruh isi file `supabase/schema.sql`
3. Buka **Authentication > Users** → klik **Add user** → buat akun admin (email + password). Akun inilah yang dipakai login di halaman `/admin/login`.
4. Buka **Settings > API** → catat:
   - `Project URL`
   - `anon public key`

## 2. Setup Environment Variable

Salin `.env.local.example` menjadi `.env.local`, lalu isi dengan URL & anon key dari langkah di atas:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=isi-dengan-anon-key
```

## 3. Menjalankan di Lokal (opsional)

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## 4. Deploy ke Vercel

**Cara termudah (via GitHub):**

1. Push folder project ini ke repository GitHub baru
2. Buka https://vercel.com → **Add New Project** → import repo tersebut
3. Saat konfigurasi, tambahkan Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Klik **Deploy**

**Alternatif via Vercel CLI:**

```bash
npm install -g vercel
vercel login
vercel
# saat diminta, isi environment variable yang sama seperti di atas
vercel --prod
```

## Struktur Halaman

| URL | Keterangan |
|---|---|
| `/` | Daftar semua kegiatan (publik) |
| `/event/[id]` | Form absensi untuk satu kegiatan (publik, link ini yang dibagikan ke peserta) |
| `/admin/login` | Login admin |
| `/admin` | Dashboard admin: buat kegiatan, salin link, hapus |
| `/admin/event/[id]` | Rekap kehadiran per kegiatan + export CSV |

## Catatan Keamanan

- Peserta hanya bisa **mengirim** data absensi, tidak bisa membaca data peserta lain (diatur lewat Row Level Security di Supabase).
- Hanya user yang login (admin) yang bisa membuat kegiatan dan melihat/menghapus rekap.
- Tidak ada pencegahan absen ganda secara otomatis di versi ini — bisa ditambahkan validasi nomor HP unik per kegiatan bila diperlukan.
