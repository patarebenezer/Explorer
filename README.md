# Windows Explorer Demo (Next.js + Prisma + Tailwind)

Ini adalah contoh aplikasi **Windows Explorer-like** yang dibangun menggunakan:

- **Next.js App Router** (folder `app/`)
- **Prisma** (ORM, terhubung ke MySQL)
- **TailwindCSS** (styling)
- **TypeScript**

Aplikasi ini menampilkan folder tree di panel kiri dan daftar subfolder di panel kanan.

## Fitur

- Panel kiri: struktur folder nested tanpa library tree eksternal (dibangun dari nol)
- Panel kanan: menampilkan subfolder langsung dari folder yang dipilih
- Data folder disimpan di MySQL via Prisma
- Styling menggunakan TailwindCSS

## Persiapan

1. **Clone repo** lalu install dependencies:

   ```bash
   npm install
   # atau
   yarn
   ```

2. **Konfigurasi database**  
   Buat file `.env` dan isi koneksi database MySQL Anda:

   ```
   DATABASE_URL="mysql://user:password@localhost:3306/nama_database"
   ```

3. **Jalankan migrasi & seed Prisma:**

   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

   Perintah ini akan membuat tabel `Folder` dan mengisi data contoh.

## Menjalankan Development Server

```bash
npm run dev
# atau
yarn dev
```

Akses [http://localhost:3000](http://localhost:3000) di browser.

## Struktur Project

```
app/
  api/
    folders/
      route.ts                   // GET semua folder
      [id]/children/route.ts     // GET subfolder berdasarkan parentId
  components/
    FolderTree.tsx
    FolderItem.tsx
    RightPanel.tsx
  page.tsx                       // halaman utama
prisma/
  schema.prisma                  // definisi schema
  seed.ts                        // seed data awal
```

## Mengedit Halaman

Edit `app/page.tsx` untuk mengubah UI utama. TailwindCSS sudah terpasang dan siap dipakai di seluruh project.

## Deploy

Aplikasi ini siap di-deploy ke [Vercel](https://vercel.com) atau server Next.js lain. Pastikan variabel lingkungan `DATABASE_URL` terisi di platform yang Anda gunakan.
