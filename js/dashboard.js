const KUNCI_DATA = "panggung_data";

const dataAwal = {
  pengguna: {
    id: "Admin",
    nama: "Admin",
    inisial: "AD",
    peran: "Administrator",
    email: "admin@panggung.id",
  },

  events: [
    {
      id: "e1",
      kode: "SNJA",
      nama: "Senja di kota - Indie Fest",
      kategori: "Konser",
      tanggal: "2026-12-31",
      jam: "16.00",
      lokasi: "GOR Seomantri Jakarta",
      status: "aktif",
      penyelenggara: "Admin Panggung",
    },
    {
      id: "e3",
      kode: "WKSP",
      nama: "Workshop Sablon & Zine",
      kategori: "Workshop",
      tanggal: "2026-12-22",
      jam: "13.00",
      lokasi: "Ruang Kreatif Kemang",
      status: "aktif",
      penyelenggara: "Admine Panggung",
    },
  ],

  kategoriTiket: [
    { id: "k1", eventId: "e1", nama: "Early Bird", harga: 75000, kuota: 100 },
    { id: "k2", eventId: "e1", nama: "Reguler", harga: 125000, kuota: 300 },
    { id: "k3", eventId: "e1", nama: "VIP", harga: 350000, kuota: 50 },
    { id: "k4", eventId: "e2", nama: "Entry", harga: 15000, kuota: 500 },
    { id: "k5", eventId: "e2", nama: "Early Access", harga: 35000, kuota: 100 },
    { id: "k6", eventId: "e3", nama: "Reguler", harga: 150000, kuota: 40 },
    {
      id: "k7",
      eventId: "e3",
      nama: "Bundle Zine Kit",
      harga: 220000,
      kuota: 20,
    },
  ],

  pesanan: [
    {
      id: "P001",
      eventId: "e1",
      kategoriId: "k1",
      pembeli: "Rina Putri",
      email: "rina@mail.com",
      jumlah: 2,
      status: "lunas",
      tanggal: "2026-12-01",
      sudahCheckIn: 0,
    },
    {
      id: "P002",
      eventId: "e1",
      kategoriId: "k1",
      pembeli: "Dimas Aditya",
      email: "dimas@mail.com",
      jumlah: 4,
      status: "lunas",
      tanggal: "2026-12-01",
      sudahCheckIn: 0,
    },
    {
      id: "P003",
      eventId: "e1",
      kategoriId: "k2",
      pembeli: "Salsabila Nur",
      email: "salsa@mail.com",
      jumlah: 3,
      status: "lunas",
      tanggal: "2026-12-02",
      sudahCheckIn: 0,
    },
    {
      id: "P004",
      eventId: "e1",
      kategoriId: "k3",
      pembeli: "Bagas Pratama",
      email: "bagas@mail.com",
      jumlah: 2,
      status: "lunas",
      tanggal: "2026-12-03",
      sudahCheckIn: 0,
    },
    {
      id: "P005",
      eventId: "e1",
      kategoriId: "k2",
      pembeli: "Nadia Safitri",
      email: "nadia@mail.com",
      jumlah: 5,
      status: "menunggu",
      tanggal: "2026-12-05",
      sudahCheckIn: 0,
    },
    {
      id: "P006",
      eventId: "e2",
      kategoriId: "k4",
      pembeli: "Kevin Wijaya",
      email: "kevin@mail.com",
      jumlah: 6,
      status: "lunas",
      tanggal: "2026-12-04",
      sudahCheckIn: 2,
    },
    {
      id: "P007",
      eventId: "e2",
      kategoriId: "k5",
      pembeli: "Alya Rahma",
      email: "alya@mail.com",
      jumlah: 2,
      status: "lunas",
      tanggal: "2026-12-04",
      sudahCheckIn: 1,
    },
    {
      id: "P008",
      eventId: "e3",
      kategoriId: "k6",
      pembeli: "Fajar Ramadhan",
      email: "fajar@mail.com",
      jumlah: 1,
      status: "lunas",
      tanggal: "2026-12-05",
      sudahCheckIn: 0,
    },
    {
      id: "P009",
      eventId: "e3",
      kategoriId: "k7",
      pembeli: "Intan Maharani",
      email: "intan@mail.com",
      jumlah: 2,
      status: "lunas",
      tanggal: "2026-12-06",
      sudahCheckIn: 0,
    },
    {
      id: "P010",
      eventId: "e2",
      kategoriId: "k4",
      pembeli: "Rizky Hidayat",
      email: "rizky@mail.com",
      jumlah: 2,
      status: "batal",
      tanggal: "2026-12-06",
      sudahCheckIn: 0,
    },
  ],
};

function ambilData() {
  try {
    const tersimpan = localStorage.getItem(KUNCI_DATA);
    if (tersimpan) return JSON.parse(tersimpan);
  } catch (e) {}
  return structuredClone(dataAwal);
}
function simpanData(data) {
  try {
    localStorage.setItem(KUNCI_DATA, JSON.stringify(data));
  } catch (e) {}
}
function buatTiket(data) {
  const urutan = {};
  const tiket = [];
  data.pesanan
    .filter((p) => p.status === "lunas")
    .forEach((p) => {
      const event = data.events.find((e) => e.id === p.eventId);
      for (let i = 0; i < p.jumlah; i++) {
        urutan[event.kode] = (urutan[event.kode] || 0) + 1;
        tiket.push({
          kode:
            "EVT-" +
            event.kode +
            "-" +
            String(urutan[event.kode]).padStart(4, "0"),
          pesananId: p.id,
          eventId: p.eventId,
          kategoriId: p.kategoriId,
          sudahCheckIn: i < p.sudahCheckIn,
        });
      }
    });
  return tiket;
}
function hitungTerjual(data, kategoriId) {
  return data.pesanan
    .filter((p) => p.kategoriId === kategoriId && p.status === "lunas")
    .reduce((total, p) => total + p.jumlah, 0);
}
function hitungStatistik(data) {
  const tiket = buatTiket(data);
  return {
    eventAktif: data.events.filter((e) => e.status === "aktif").length,
    kategoriTiket: data.kategoriTiket.length,
    tiketTerjual: tiket.length,
    sudahCheckIn: tiket.filter((t) => t.sudahCheckIn).length,
  };
}
function hitungKuotaEvent(data, eventId) {
  return data.kategoriTiket
    .filter((k) => k.eventId === eventId)
    .map((k) => {
      const terjual = hitungTerjual(data, k.id);
      return {
        nama: k.nama,
        terjual: terjual,
        kuota: k.kuota,
        persen: Math.round((terjual / k.kuota) * 100),
      };
    });
}
function validasiKode(data, kode) {
  const tiket = buatTiket(data).find(
    (t) => t.kode === kode.trim().toUpperCase(),
  );
  if (!tiket) return { sukses: false, pesan: "Kode tidak ditemukan." };
  if (tiket.sudahCheckIn)
    return { sukses: false, pesan: "Tiket sudah dipakai check-in." };
  return { sukses: true, pesan: "Kode valid.", tiket: tiket };
}

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}
