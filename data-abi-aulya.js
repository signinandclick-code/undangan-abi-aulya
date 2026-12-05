/**
 * ============================================================================
 * DATA UNDANGAN DIGITAL — ABI & AULYA
 * ============================================================================
 * - Tambah ?to=Nama+Tamu pada URL untuk menampilkan nama tamu otomatis.
 * - Nomor rsvpWhatsApp memakai kode negara dan hanya digit.
 * ============================================================================
 */
window.undanganAbiAulya = {
  // Tanggal utama untuk Hitung Mundur, Kalender, dan Tombol Simpan ke Kalender
  weddingDate: "2026-12-27T10:00:00+07:00",
  weddingEndDate: "2026-12-27T19:00:00+07:00",
  calendarTitle: "Pernikahan Abi & Aulya (Ngunduh Mantu)",
  calendarLocation: "Komplek Sarua Permai Jl. Lempar Cakram Blok C9 No.1, Kel.Benda Baru, Kec. Pamulang, Kota Tangerang Selatan, Banten",

  // 1. Mempelai Pria (ditampilkan pertama sesuai brief)
  groom: {
    shortName: "Abi",
    initial: "A",
    fullName: "Abimanyu Mahardhika, S.T.",
    roleLabel: "Putra dari",
    parents: "Bapak Sulis Suwarno (RH)\n&\nIbu Surahayu Arbiyah",
    photo: "assets/groom-dummy.webp",
    family: [
      "Orang Tua : Bapak Sulis Suwarno (RH) & Ibu Surahayu Arbiyah"
    ]	
  },

  // 2. Mempelai Wanita (ditampilkan kedua sesuai brief)
  bride: {
    shortName: "Aulya",
    initial: "A",
    fullName: "Aulya Syafina Palwa, S.Pd.",
    roleLabel: "Putri dari",
    parents: "Bapak Musbi Rohali (RH)\n&\nIbu Nursiah",
    photo: "assets/bride-dummy.webp",
    family: [
      "Orang Tua : Bapak Musbi Rohali (RH) & Ibu Nursiah",
    ]
  },

  // 3. Rangkaian Acara (Prosesi Panggih, Resepsi Ngunduh Mantu, lalu Akad)
  events: [
    {
      key: "panggih",
      featured: false,
      title: "Prosesi Panggih",
      start: "2026-12-27T10:00:00+07:00",
      timeLabel: "10.00 – 11.00 WIB",
      venue: "Komplek Sarua Permai",
      address: "Jl. Lempar Cakram Blok C9 No.1, Kel.Benda Baru, Kec. Pamulang, Kota Tangerang Selatan, Banten",
      map: "https://maps.app.goo.gl/jYf8X1Sz9UaGFCJE9?g_st=ic"
    },
    {
      key: "ngunduh",
      featured: true,
      title: "Resepsi\nNgunduh Mantu",
      start: "2026-12-27T11:00:00+07:00",
      sessions: [
        { label: "Sesi 1", timeLabel: "11.00 – 14.00 WIB" },
	{ label: "Sesi 2", timeLabel: "16.00 – 19.00 WIB" },
      ],
      venue: "Komplek Sarua Permai",
      address: "Jl. Lempar Cakram Blok C9 No.1, Kel.Benda Baru, Kec. Pamulang, Kota Tangerang Selatan, Banten",
      map: "https://maps.app.goo.gl/jYf8X1Sz9UaGFCJE9?g_st=ic"
    },
    {
      key: "akad",
      featured: false,
      title: "Akad",
      start: "2026-05-30T09:00:00+07:00",
      timeLabel: "09.00 – 15.00 WIB",
      venue: "NSO Hotel & GSG",
      address: "Kota Metro, Lampung",
      map: "https://www.google.com/maps/search/?api=1&query=NSO%20Hotel%20%26%20GSG%2C%20Kota%20Metro%2C%20Lampung"
    }
  ],

  // 4. Tanda Kasih (BNI, DANA, dan Kirim Hadiah)
  bni: {
    bank: "Bank BNI",
    number: "867 818 555",
    name: "a.n. Abimanyu Mahardhika"
  },
  dana: {
    provider: "DANA",
    number: "0813 1221 8967",
    name: "a.n. Abimanyu Mahardhika"
  },
  gift: {
    name: "Abi & Aulya",
    phone: "0813 1221 8967",
    address: "Komplek Sarua Permai Jl. Lempar Cakram Blok C9 No.1, Kel.Benda Baru, Kec. Pamulang, Kota Tangerang Selatan, Banten"
  },

  // 5. RSVP
  rsvpWhatsApp: "6285143655860",

  // 6. Galeri Foto Pernikahan
  gallery: [
    {
      src: "assets/gallery-1.webp",
      caption: "Kenangan Abi & Aulya"
    },
    {
      src: "assets/gallery-2.webp",
      caption: "Kenangan Abi & Aulya"
    },
    {
      src: "assets/gallery-3.webp",
      caption: "Kenangan Abi & Aulya"
    },
    {
      src: "assets/gallery-4.webp",
      caption: "Kenangan Abi & Aulya"
    },
    {
      src: "assets/Abi-Aulya-Foto-Keluarga-Senada-Galeri.webp",
      caption: "Kenangan Abi & Aulya"
    }
  ]
};
