const undangan = {
  namaPria: "Andi",
  namaWanita: "Sari",
  tanggal: "2027-12-20T10:00:00",
  quote: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.",
  quoteSumber: "QS. Ar-Rum: 21",

  mempelai: [
    {
      label: "The Groom",
      nama: "Andi Pratama",
      panggilan: "Andi",
      anakKe: "Putra Pertama",
      orangTua: "Bapak Ahmad & Ibu Siti",
      foto: "../assets/foto1.PNG"
    },
    {
      label: "The Bride",
      nama: "Sari Lestari",
      panggilan: "Sari",
      anakKe: "Putri Kedua",
      orangTua: "Bapak Budi & Ibu Rina",
      foto: "../assets/foto2.PNG"
    }
  ],

  event: [
    {
      nama: "Akad Nikah",
      tanggal: "Sabtu, 20 Desember 2027",
      jam: "08.00 - 10.00 WIB",
      tempat: "Masjid Istiqlal",
      alamat: "Jl. Taman Wijaya Kusuma, Ps. Baru, Sawah Besar, Jakarta Pusat 10710",
      maps: "https://www.google.com/maps/search/?api=1&query=Masjid+Istiqlal+Jakarta"
    },
    {
      nama: "Resepsi",
      tanggal: "Sabtu, 20 Desember 2027",
      jam: "11.00 - 15.00 WIB",
      tempat: "Balai Kartini",
      alamat: "Jl. Gatot Subroto Kav. 37, Kuningan Timur, Setiabudi, Jakarta Selatan 12950",
      maps: "https://www.google.com/maps/search/?api=1&query=Balai+Kartini+Jakarta"
    }
  ],

  background: {
    quote: "../assets/foto5.jpg",
    countdown: "../assets/foto7.jpg",
    event: "../assets/foto4.jpg",
    timeline: "../assets/foto10.jpg",
    rsvp: "../assets/foto8.jpg",
    penutup: "../assets/foto9.jpg"
  },

  lokasi: "Gedung Serbaguna, Jakarta",
  mapsLink: "https://maps.google.com/?q=Gedung+Serbaguna+Jakarta",
  fotoCover: "../assets/foto3.JPG",

  galeri: [
    "../assets/foto1.PNG",
    "../assets/foto2.PNG",
    "../assets/foto3.JPG",
    "../assets/foto4.jpg",
    "../assets/foto5.jpg",
    "../assets/foto6.jpg",
    "../assets/foto7.jpg",
    "../assets/foto8.jpg",
    "../assets/foto9.jpg",
    "../assets/foto10.jpg",
    "../assets/foto11.jpg",
    "../assets/foto12.jpg"
  ],

  musik: "../assets/musik.mp3",
  ucapan: "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Anda untuk hadir di acara pernikahan kami.",

  // URL Apps Script RSVP (dari Deploy Web App)
  rsvpApi: "https://script.google.com/macros/s/AKfycbxNB9GCjazI1-y_Yd6tywBGJ-8lOa2Em9u5ovrvO0eLZ63T3Wy5TV3e_KD7JJ2N45lm1Q/exec",

  // Opsional: hapus blok gift ini kalau tidak ingin menampilkan Wedding Gift
  gift: {
    judul: "Wedding Gift",
    deskripsi: "Doa restu Anda adalah karunia terindah bagi kami. Namun jika memberi adalah ungkapan kasih Anda, Anda dapat mengirimkan melalui:",
    rekening: [
      { bank: "BCA", nomor: "1234567890", atasNama: "Andi Pratama" },
      { bank: "Mandiri", nomor: "0987654321", atasNama: "Sari Lestari" }
    ],
    ewallet: [
      { nama: "GoPay / OVO / DANA", nomor: "081234567890", atasNama: "Andi Pratama" }
    ],
    alamat: {
      nama: "Andi Pratama",
      detail: "Jl. Merdeka No. 10, Jakarta Pusat 10110"
    }
  },

  timeline: [
    { tanggal: "2023-06-01", judul: "Pertama Bertemu", cerita: "Kami bertemu di kampus..." },
    { tanggal: "2024-01-15", judul: "Mulai Menjalin", cerita: "Setelah setahun berteman..." },
    { tanggal: "2026-12-20", judul: "Menikah", cerita: "Kami memutuskan untuk bersama selamanya." }
  ]
};
