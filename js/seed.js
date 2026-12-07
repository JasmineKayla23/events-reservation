function seedData(force = false) {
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
      id: "usr_321",
      nama: "Yves Constantine",
      email: "yves_15@mail.com",
      password: "yves123",
      role: "guest",
    },
  ]);
  DB.set("events", [
    {
      id: "EV-001",
      name: "Senja di Selatan Vol. 1",
      category: "Musik",
      date: iso(Date.parse("2026-12-10T04:21:37.216Z")),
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
      date: iso(iso + 3 * D),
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
      date: iso(Date.parse(now + 7 * D)),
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
      date: iso(Date.parse(now.getTime() + 30 * D)),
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
      date: iso(Date.parse(now + 37 * D)),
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
      date: iso(now + 3 * D),
      location: "M Bloc Space, Jakarta",
    },
  ]);
  DB.set("ticketTypes", ["VIP", "Regular", "Early Bird"]);

  localStorage.setItem(flag, new Date().toISOString());
  return true;
}

seedData();
