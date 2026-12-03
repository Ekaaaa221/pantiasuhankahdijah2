# Panduan Foto Galeri Panti Asuhan Khadijah II

Setiap kegiatan memiliki folder khusus untuk menyimpan 1–3 foto. Saat kartu kegiatan dipilih, foto-foto itu dapat digeser satu per satu.

## Folder kegiatan

Simpan foto di folder kegiatan yang sesuai di dalam `images/galeri/`:

- `belajar-bersama/`
- `setoran-hafalan/`
- `pelatihan-komputer/`
- `makan-bersama/`
- `kelas-tata-boga/`
- `hari-besar-islam/`

Namai foto `foto-1.jpg`, `foto-2.jpg`, dan `foto-3.jpg`. Boleh memakai 1, 2, atau 3 foto. Format `.jpg`, `.png`, dan `.webp` bisa digunakan, sesuaikan juga ekstensi pada path di bawah.

## Hubungkan foto ke kegiatan

Buka `data/galeri.js`, cari kegiatan yang sesuai, lalu isi properti `photos`. Contoh untuk kegiatan belajar bersama:

```javascript
image: "images/galeri/belajar-bersama.jpg", // Sampul kartu kegiatan
photos: [
    "images/galeri/belajar-bersama/foto-1.jpg",
    "images/galeri/belajar-bersama/foto-2.jpg",
    "images/galeri/belajar-bersama/foto-3.jpg"
],
```

Hapus baris foto yang tidak dipakai. Properti `image` menentukan sampul kartu galeri. Properti `photos` menentukan foto-foto yang tampil dan bisa digeser di lightbox. Jika `photos` kosong, lightbox memakai gambar sampul.

## Menambah kegiatan baru

1. Buat folder baru di `images/galeri/` dan simpan 1–3 foto di dalamnya.
2. Tambahkan satu objek kegiatan di dalam array `window.GALLERY_ITEMS` pada `data/galeri.js`.
3. Isi `title`, `category`, `description`, `image`, `photos`, `icon`, dan `gradient`.
4. Simpan lalu muat ulang website.

Kategori yang tersedia: `pendidikan`, `keagamaan`, `keterampilan`, dan `kebersamaan`.
