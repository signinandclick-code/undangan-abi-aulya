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
    fullName: "Abimanyu Mahardika, S.T.",
    roleLabel: "Putra pertama dari",
    parents: "Bapak Sulis Suwarno (RH) & Ibu Surahayu Arbiyah",
    photo: "assets/groom-dummy.webp",
    family: [
      "Orang Tua: Bapak Sulis Suwarno (RH) & Ibu Surahayu Arbiyah"
    ]	
  },

  // 2. Mempelai Wanita (ditampilkan kedua sesuai brief)
  bride: {
    shortName: "Aulya",
    initial: "A",
    fullName: "Aulya Syafina Palwa, S.pd.",
    roleLabel: "Putri kedua dari",
    parents: "Bapak Musbi Rohali (RH) & Ibu Nursiah",
    photo: "assets/bride-dummy.webp",
    family: [
      "Orang Tua: Bapak Musbi Rohali (RH) & Ibu Nursiah",
    ]
  },

  // 3. Rangkaian Acara (Ngunduh Mantu Sesi 1 dan Sesi 2, lalu Akad Nikah)
  events: [
    {
      key: "panggih",
      featured: false,
      badge: "Sakral",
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
      badge: "Acara Utama",
      title: "Ngunduh Mantu",
      start: "2026-12-27T11:00:00+07:00",
      sessions: [
        { label: "Sesi 1", timeLabel: "11.00 – 14.00 WIB" },
	{ label: "Sesi 2", timeLabel: "16.00 – 19.00 WIB" },
      ],
      venue: "Komplek Sarua Permai",
      address: "Jl. Lempar Cakram Blok C9 No.1, Kel.Benda Baru, Kec. Pamulang, Kota Tangerang Selatan, Banten",
      map: "https://maps.app.goo.gl/jYf8X1Sz9UaGFCJE9?g_st=ic"
    }
  ],

  // 4. Tanda Kasih (BNI, DANA, dan Kirim Hadiah)
  bni: {
    bank: "Bank BNI",
    number: "867 818 555",
    name: "a.n. Abimanyu Mahardika"
  },
  dana: {
    provider: "DANA",
    number: "0813 1221 8967",
    name: "a.n. Abimanyu Mahardika"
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
      src: "assets/gallery-5.webp",
      caption: "Kenangan Abi & Aulya"
    }
  ]
};
