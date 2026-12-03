// DATA GALERI — tiap kegiatan punya folder sendiri untuk 1–3 foto.
// "image" adalah sampul kartu; isi "photos" dengan foto-foto yang tampil di lightbox.
// Kategori yang tersedia: pendidikan, keagamaan, keterampilan, kebersamaan.
window.GALLERY_ITEMS = [
    {
        title: "Belajar Bersama & Bimbingan PR",
        category: "pendidikan",
        description: "Pendampingan akademik harian untuk memastikan prestasi sekolah.",
        image: "images/profil/kegiatan_panti2.jpg",
        photos: ["images/profil/kegiatan_panti2.jpg"],
        icon: "fa-graduation-cap",
        gradient: "from-emerald-600 to-teal-800"
    },
    {
        title: "Setoran Hafalan Al-Qur'an",
        category: "keagamaan",
        description: "Kajian rutin ba'da Maghrib dan bimbingan tajwid santri.",
        image: "images/galeri/setoran-hafalan/foto-1.jpg",
        photos: [
            "images/galeri/setoran-hafalan/foto-1.jpg",
            "images/galeri/setoran-hafalan/foto-2.jpg",
            "images/galeri/setoran-hafalan/foto-3.jpg"
        ],
        icon: "fa-book-quran",
        gradient: "from-amber-500 to-amber-700"
    },
    {
        title: "Kerja Bakti",
        category: "kebersamaan",
        description: "Kegiatan gotong royong membersihkan dan merapikan lingkungan panti untuk menumbuhkan kepedulian serta kebersamaan.",
        image: "images/galeri/kerja-baktio/dwsdw.jpeg",
        photos: [
            "images/galeri/kerja-baktio/dwsdw.jpeg",
            "images/galeri/kerja-baktio/kerjabakti.jpeg",
            "images/galeri/kerja-baktio/WhatsApp Image 2026-12-02 at 16.50.03.jpeg"
        ],
        icon: "fa-broom",
        gradient: "from-emerald-700 to-slate-800"
    },
    {
        title: "Makan Bersama Pengurus",
        category: "kebersamaan",
        description: "Mempererat tali silaturahmi dan rasa kekeluargaan di asrama.",
        image: "images/galeri/makan-bersama/1641900395783.jpg",
        photos: [
            "images/galeri/makan-bersama/1641900395783.jpg",
            "images/galeri/makan-bersama/1641900395824.jpg",
            "images/galeri/makan-bersama/1641900395921.jpg",
            "images/galeri/makan-bersama/1641900396035.jpg"
        ],
        icon: "fa-utensils",
        gradient: "from-rose-500 to-amber-600"
    },
    {
        title: "Kelas Banjari",
        category: "keagamaan",
        description: "Latihan seni hadrah dan lantunan shalawat untuk menumbuhkan kekompakan serta kecintaan kepada Rasulullah.",
        image: "images/galeri/banjari/1707275846408.jpg",
        photos: [
            "images/galeri/banjari/1707275846408.jpg",
            "images/galeri/banjari/IMG_3182.jpg",
            "images/galeri/banjari/IMG-20210501-WA0028.jpg"
        ],
        icon: "fa-drum",
        gradient: "from-emerald-700 to-teal-900"
    },
    {
        title: "Peringatan Hari Besar Islam",
        category: "keagamaan",
        description: "Perayaan Maulid dan Isra Mi'raj dengan beragam pentas seni santri.",
        image: "images/galeri/hari-besar-islam/foto-1.jpg",
        photos: [
            "images/galeri/hari-besar-islam/foto-1.jpg",
            "images/galeri/hari-besar-islam/foto-2.jpg",
            "images/galeri/hari-besar-islam/foto-3.jpg"
        ],
        icon: "fa-star-and-crescent",
        gradient: "from-emerald-800 to-teal-900"
    },
    {
        title: "Perayaan Idul Adha",
        category: "keagamaan",
        description: "Kegiatan menyambut Idul Adha bersama anak-anak, termasuk ibadah dan berbagi kebahagiaan.",
        image: "images/galeri/Idul adha/1720536122742.jpg",
        photos: [
            "images/galeri/Idul adha/1720536122742.jpg",
            "images/galeri/Idul adha/1720536122765.jpg",
            "images/galeri/Idul adha/1737356999709.jpg",
            "images/galeri/Idul adha/1737356999725.jpg"
        ],
        icon: "fa-mosque",
        gradient: "from-emerald-700 to-teal-900"
    },
    {
        title: "Perayaan Agustusan",
        category: "kebersamaan",
        description: "Perayaan kemerdekaan Republik Indonesia dengan berbagai lomba dan kegiatan kebersamaan anak-anak.",
        image: "images/galeri/agustusan1.jpg",
        photos: [
            "images/galeri/agustusan1.jpg",
            "images/galeri/agustusan2.jpg",
            "images/galeri/agustusan3.jpg"
        ],
        icon: "fa-flag",
        gradient: "from-rose-600 to-red-800"
    },
    {
        title: "Ziarah Wali",
        category: "keagamaan",
        description: "Kegiatan ziarah ke makam para wali untuk mengenal sejarah penyebaran Islam dan menumbuhkan nilai religius pada anak-anak.",
        image: "images/galeri/ziarah-wali/1693973082217.jpg",
        photos: [
            "images/galeri/ziarah-wali/1693973082217.jpg",
            "images/galeri/ziarah-wali/1693973082361.jpg",
            "images/galeri/ziarah-wali/1693973082557.jpg",
            "images/galeri/ziarah-wali/1693973082600.jpg",
            "images/galeri/ziarah-wali/1771141388241.jpg",
            "images/galeri/ziarah-wali/1771141388313.jpg"
        ],
        icon: "fa-mosque",
        gradient: "from-emerald-800 to-teal-900"
    },
    {
        title: "Wisata Edukasi dan Rekreasi",
        category: "kebersamaan",
        description: "Kegiatan berwisata bersama untuk menambah pengalaman, mempererat kebersamaan, dan menciptakan kenangan bagi anak-anak.",
        image: "images/galeri/wisata/1641900395626.jpg",
        photos: [
            "images/galeri/wisata/1641900395626.jpg",
            "images/galeri/wisata/1641900395645.jpg",
            "images/galeri/wisata/1641900396151.jpg",
            "images/galeri/wisata/1641900396189.jpg",
            "images/galeri/wisata/1641900396398.jpg"
        ],
        icon: "fa-bus",
        gradient: "from-sky-600 to-emerald-700"
    },
    {
        title: "Istighosah Rutin",
        category: "keagamaan",
        description: "Kegiatan doa bersama yang rutin dilaksanakan untuk memohon kebaikan dan menumbuhkan kebersamaan serta nilai religius anak-anak.",
        image: "images/galeri/istigosah/IMG-20211021-WA0050.jpg",
        photos: [
            "images/galeri/istigosah/IMG-20211021-WA0050.jpg",
            "images/galeri/istigosah/IMG-20211021-WA0052.jpg",
            "images/galeri/istigosah/IMG-20211023-WA0003.jpg"
        ],
        icon: "fa-hands-praying",
        gradient: "from-emerald-800 to-teal-900"
    },
    {
        title: "Arahan Rutin Hari Sabtu",
        category: "kebersamaan",
        description: "Kegiatan arahan dan pembinaan rutin setiap hari Sabtu untuk mendampingi perkembangan serta kedisiplinan anak-anak.",
        image: "images/galeri/arahan rutin/IMG_0324.jpg",
        photos: [
            "images/galeri/arahan rutin/IMG_0324.jpg",
            "images/galeri/arahan rutin/IMG_0326.jpg",
            "images/galeri/arahan rutin/IMG_0328.jpg"
        ],
        icon: "fa-people-group",
        gradient: "from-sky-700 to-emerald-800"
    },
];
