function seedData(force = false) {
  console.log("Seed  running...")
  const flag = DB.PREFIX + "seeded";
  if (localStorage.getItem(flag) && !force) return false;
  if (force) localStorage.clearAll();

  const H = 3600 * 1000; // 1 jam dalam milidetik
  const D = 24 * H; // 1 hari dalam milidetik
  const now = Date.UTC(); // date object sekarang
  const iso = (ms) => {
    const date = new Date(ms);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = date.toLocaleString("en-GB", {
      month: "short",
      timeZone: "UTC",
    });
    const year = date.getUTCFullYear();

    return `${day}-${month}-${year}`;
  };


  DB.set("users", [
    {
      id: "usr_321",
      nama: "Yves Constantine",
      email: "yves_15@mail.com",
      password: "yves123",
      role: "guest",
    },
  ]);
  DB.set("events", [
      {
        id: 'ma-001',
        name: 'Pasar Kreatif Akhir Pekan',
        category: 'Market',
        date: '2027-01-23',
        location: 'Gudang Sarinah, Jakarta',
        price: 45000,
        sold: 120,
        capacity: 350,
        status: 'Penjualan aktif',
        icon: '❀',
        style: 'market'
    },
    {
      id: 'mo-002',
      name: 'Pasar Kaget Kemang',
      category: 'Market',
      date: '2027-01-30',
      location: 'Kemang Village, Jakarta',
      price: 25000,
      sold: 95,
      capacity: 250,
      status: 'Penjualan aktif',
      icon: '✿',
      style: 'market'
    },
    {
      id: 'mo-003',
      name: 'Thrift & Vintage Fair',
      category: 'Market',
      date: '2027-02-06',
      location: 'Pos Bloc, Jakarta',
      price: 30000,
      sold: 210,
      capacity: 400,
      status: 'Penjualan aktif',
      icon: '❀',
      style: 'market'
    },
    {
      id: 'mo-004',
      name: 'Festival Jajanan Nusantara',
      category: 'Market',
      date: '2027-02-13',
      location: 'Lapangan Banteng, Jakarta',
      price: 20000,
      sold: 480,
      capacity: 800,
      status: 'Penjualan aktif',
      icon: '✾',
      style: 'market'
    },
    {
      id: 'mo-005',
      name: 'Bazar Buku & Zine',
      category: 'Market',
      date: '2027-02-20',
      location: 'Perpustakaan Jakarta, Cikini',
      price: 15000,
      sold: 60,
      capacity: 200,
      status: 'Segera dibuka',
      icon: '✿',
      style: 'market'
    },
    {
      id: 'mo-006',
      name: 'Pasar Tanaman Hias Urban',
      category: 'Market',
      date: '2027-02-27',
      location: 'Taman Menteng, Jakarta',
      price: 10000,
      sold: 0,
      capacity: 300,
      status: 'Segera dibuka',
      icon: '❀',
      style: 'market'
    },
    {
        id: 'EV-001',
        name: 'Senja di Selatan Vol. 1',
        category: 'Musik',
        date: '2026-12-05',
        location: 'M Bloc Space, Jakarta',
        price: 125000,
        sold: 342,
        capacity: 500,
        status: 'Penjualan aktif',
        icon: '♫',
        style: 'music'
    },
      {
        id: 'EV-005',
        name: 'Pasar Kreatif Akhir Pekan',
        category: 'Market',
        date: '2027-01-23',
        location: 'Gudang Sarinah, Jakarta',
        price: 45000,
        sold: 120,
        capacity: 350,
        status: 'Penjualan aktif',
        icon: '❀',
        style: 'market'
    },
    {
      id: "EV-001",
      name: "Senja di Selatan Vol. 1",
      category: "Musik",
      date: iso("2026-12-10T04:21:37.216Z"),
      location: "M Bloc Space, Jakarta",
      price: 125000,
      sold: 342,
      capacity: 500,
      status: "Penjualan aktif",
      icon: "♫",
      style: "music",
    },
    {
      id: 'EV-006',
      name: 'Nada Pagi Sunday Live',
      category: 'Musik',
      date: '2026-12-13',
      location: 'Hall Basket Senayan, Jakarta',
      price: 100000,
      sold: 215,
      capacity: 400,
      status: 'Penjualan aktif',
      icon: '♫',
      style: 'music'
    },
    {
      id: 'EV-007',
      name: 'Jazz di Tengah Kota',
      category: 'Musik',
      date: '2026-12-12',
      location: 'Taman Ismail Marzuki, Jakarta',
      price: 150000,
      sold: 410,
      capacity: 600,
      status: 'segera dibuka',
      icon: '♫',
      style: 'music'
    },
    {
      id: 'EV-008',
      name: 'Indie Fest Malam Minggu',
      category: 'Musik',
      date: '2026-12-19',
      location: 'Lapangan Banteng, Jakarta',
      price: 90000,
      sold: 780,
      capacity: 1000,
      status: 'Penjualan aktif',
      icon: '♫',
      style: 'music'
    },
    {
      id: 'EV-009',
      name: 'Akustik Sore Bersama',
      category: 'Musik',
      date: '2026-12-27',
      location: 'Kota Tua, Jakarta',
      price: 75000,
      sold: 120,
      capacity: 300,
      status: 'Segera dibuka',
      icon: '♫',
      style: 'music'
    },
    {
      id: 'EV-0010',
      name: 'Konser Akhir Tahun 2026',
      category: 'Musik',
      date: '2026-12-31',
      location: 'Istora Senayan, Jakarta',
      price: 300000,
      sold: 2000,
      capacity: 2000,
      status: 'Tiket habis',
      icon: '♫',
      style: 'music'
    },
    {
      id: "GHU-576",
      name: "Firasat",
      category: "Musik",
      date: "2026-Nov-15",
      location: "Jakarta International Stadium",
      price: 125000,
      sold: 342,
      capacity: 500,
      status: "Penjualan aktif",
      icon: "♫",
      style: "music",
    },
    {
      id: "EV-002",
      name: "Pasar Sore: Local Finds",
      category: "Market",
      date: "15-Nov-2025",
      location: "Taman Ismail Marzuki",
      price: 35000,
      sold: 186,
      capacity: 300,
      status: "Penjualan aktif",
      icon: "✿",
      style: "market",
    },
    {
      id: "EV-003",
      name: "Ruang Rupa: Keramik Dasar",
      category: "Workshop",
      date:  "2026-Des-9",
      location: "Kemang, Jakarta",
      price: 200000,
      sold: 28,
      capacity: 40,
      status: "Segera dibuka",
      icon: "◒",
      style: "workshop",
    },
    {
      id: "EV-004",
      name: "Nada Tengah Malam",
      category: "Musik",
      date: "2026-Nov-12",
      location: "Bengkel Space, Jakarta",
      price: 150000,
      sold: 410,
      capacity: 600,
      status: "Penjualan aktif",
      icon: "♪",
      style: "jazz",
    },
  ]);
  DB.set("orderItems", [
    {
      id: "order_001",
      orderId: "ORD-001",
      userId: "budi",
      ticketType: "VIP",
      status: "Belum Check-in",
      category: "Konser",
      name: "Senja di Selatan Vol. 1",
      date:"2026-Nov-15",
      location: "M Bloc Space, Jakarta",
    },
  ]);
  DB.set("ticketTypes", ["VIP", "Regular", "Early Bird"]);

  localStorage.setItem(flag, new Date().toISOString());
  return true;
}

seedData();
