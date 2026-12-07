function seedData(force = false) {
  const flag = DB.PREFIX + "seeded";
  if (localStorage.getItem(flag) && !force) return false;
  if (force) localStorage.clearAll();

  const H = 3600 * 1000; // 1 jam dalam milidetik
  const D = 24 * H; // 1 hari dalam milidetik
  const now = Date.now(); // date object sekarang
  const iso = (ms) => new Date(ms).toISOString();

  DB.set("users", [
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
      date: iso(now + 3 * D),
      location: "M Bloc Space, Jakarta",
      price: 125000,
      sold: 342,
      capacity: 500,
      status: "Penjualan aktif",
      icon: "♫",
      style: "music",
    },
    {
      id: "GHU-576",
      name: "Firasat",
      category: "Musik",
      date: iso(now + 3 * D),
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
      date: iso(now + 7 * D),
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
      date: iso(now + 30 * D),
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
      date: iso(now + 37 * D),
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
    }
  ]);
  DB.set("ticketTypes", ["VIP", "Regular", "Early Bird"]);

  localStorage.setItem(flag, new Date().toISOString());
  return true;
}


seedData();
