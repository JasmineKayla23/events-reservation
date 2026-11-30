const initialEvents = [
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
        id: 'GHU-576',
        name: 'Firasat',
        category: 'Musik',
        date: '2026-12-05',
        location: 'Jakarta International Stadium',
        price: 125000,
        sold: 342,
        capacity: 500,
        status: 'Penjualan aktif',
        icon: '♫',
        style: 'music'
    },
    {
        id: 'EV-002',
        name: 'Pasar Sore: Local Finds',
        category: 'Market',
        date: '2026-12-12',
        location: 'Taman Ismail Marzuki',
        price: 35000,
        sold: 186,
        capacity: 300,
        status: 'Penjualan aktif',
        icon: '✿',
        style: 'market'
    },
    {
        id: 'EV-003',
        name: 'Ruang Rupa: Keramik Dasar',
        category: 'Workshop',
        date: '2027-01-09',
        location: 'Kemang, Jakarta',
        price: 200000,
        sold: 28,
        capacity: 40,
        status: 'Segera dibuka',
        icon: '◒',
        style: 'workshop'
    },
    {
        id: 'EV-004',
        name: 'Nada Tengah Malam',
        category: 'Musik',
        date: '2027-01-16',
        location: 'Bengkel Space, Jakarta',
        price: 150000,
        sold: 410,
        capacity: 600,
        status: 'Penjualan aktif',
        icon: '♪',
        style: 'jazz'
    }
];
const initialOrders = [
    {
        id: 'ORD-2841',
        name: 'Raisa Putri',
        initials: 'RP',
        avatar: '',
        event: 'Senja di Selatan Vol. 1',
        date: '28 Nov 2026, 09:42',
        qty: 2,
        total: 250000,
        status: 'Berhasil',
        code: 'RG-91A2F0'
    },
    {
        id: 'ORD-2840',
        name: 'Andra Mahesa',
        initials: 'AM',
        avatar: 'c2',
        event: 'Pasar Sore: Local Finds',
        date: '28 Nov 2026, 09:18',
        qty: 3,
        total: 105000,
        status: 'Berhasil',
        code: 'RG-72B4C8'
    },
    {
        id: 'ORD-2839',
        name: 'Dina Prameswari',
        initials: 'DP',
        avatar: 'c3',
        event: 'Senja di Selatan Vol. 1',
        date: '28 Nov 2026, 08:56',
        qty: 1,
        total: 125000,
        status: 'Menunggu',
        code: 'RG-83C5D1'
    },
    {
        id: 'ORD-2838',
        name: 'Fajar Ramadhan',
        initials: 'FR',
        avatar: 'c4',
        event: 'Nada Tengah Malam',
        date: '28 Nov 2026, 08:31',
        qty: 2,
        total: 300000,
        status: 'Berhasil',
        code: 'RG-19E6A3'
    },
    {
        id: 'ORD-2837',
        name: 'Maya Salsabila',
        initials: 'MS',
        avatar: 'c5',
        event: 'Ruang Rupa: Keramik Dasar',
        date: '28 Nov 2026, 08:12',
        qty: 1,
        total: 200000,
        status: 'Dikembalikan',
        code: 'RG-55F7B2'
    }
];
const read = (key, fallback) => {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback
    } catch {
        return fallback
    }
};
let events = read('ruang-events', initialEvents), orders = read('ruang-orders', initialOrders);
const money = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const formatDate = s => new Date(`${s}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
});
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));
const persist = () => {
    localStorage.setItem('ruang-events', JSON.stringify(events));
    localStorage.setItem('ruang-orders', JSON.stringify(orders))
};
let toastTimer;

function toast(message) {
    const node = document.getElementById('toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2600)
}

function renderEvents() {
    const list = document.getElementById('event-list');
    list.innerHTML = `<div class="countdown-card"><div class="countdown-icon">◷</div><div class="countdown-copy"><b>Presale berikutnya segera berakhir</b><small>Senja di Selatan Vol. 1 · Harga spesial terbatas</small></div><div class="countdown-clock" id="countdown-clock"><b>00</b><span>hari</span><b>00</b><span>jam</span><b>00</b><span>mnt</span><b>00</b><span>dtk</span></div></div>` + events.slice(0, 4).map(e => {
        const pct = Math.min(100, Math.round(e.sold / e.capacity * 100));
        return `<article class="event-row"><div class="event-cover ${escapeHtml(e.style)}">${escapeHtml(e.icon)}</div><div><div class="event-name">${escapeHtml(e.name)}</div><div class="event-date">${formatDate(e.date)} · ${escapeHtml(e.location.split(',')[0])}</div></div><div class="event-progress"><div class="progress-label"><span>Tiket terjual</span><b>${e.sold}/${e.capacity}</b></div><div class="progress-track"><i style="width:${pct}%"></i></div></div><span class="event-badge ${e.status === 'Segera dibuka' ? 'soon' : ''}">${escapeHtml(e.status)}</span></article>`
    }).join('');
    document.getElementById('stat-events').textContent = events.length;
    document.getElementById('event-nav-count').textContent = events.length;
    startCountdown()
}

function startCountdown() {
    const target = new Date('2026-12-02T12:00:00+07:00').getTime();
    const tick = () => {
        const el = document.getElementById('countdown-clock');
        if (!el) return;
        let diff = Math.max(0, target - Date.now());
        const units = [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
        el.innerHTML = units.map((n, i) => `<b>${String(n).padStart(2, '0')}</b><span>${['hari', 'jam', 'mnt', 'dtk'][i]}</span>`).join('')
    };
    tick();
    clearInterval(window.ruangCountdown);
    window.ruangCountdown = setInterval(tick, 1000)
}

function renderOrders(filter = '') {
    const tbody = document.getElementById('orders-body');
    const visible = orders.filter(o => `${o.name} ${o.event} ${o.id}`.toLowerCase().includes(filter.toLowerCase())).slice(0, 5);
    tbody.innerHTML = visible.map(o => `<tr><td><div class="customer-cell"><span class="customer-avatar ${o.avatar || ''}">${escapeHtml(o.initials)}</span>${escapeHtml(o.name)}</div></td><td>${escapeHtml(o.event)}</td><td class="muted-cell">${escapeHtml(o.date)}</td><td>${o.qty} tiket</td><td class="order-total">${money(o.total)}</td><td><span class="status ${o.status === 'Berhasil' ? 'paid' : o.status === 'Menunggu' ? 'pending' : 'refund'}">${escapeHtml(o.status)}</span></td><td><button class="more-button" data-code="${escapeHtml(o.code)}" aria-label="Lihat e-ticket">···</button></td></tr>`).join('');
    document.getElementById('table-count').textContent = `Menampilkan ${visible.length} dari ${orders.length} pesanan`;
    tbody.querySelectorAll('.more-button').forEach(b => b.addEventListener('click', () => {
        const order = orders.find(o => o.code === b.dataset.code);
        if (order) toast(`E-ticket ${order.code} · ${order.name}`)
    }))
}

function openTickets() {
    const select = document.getElementById('ticket-event');
    select.innerHTML = events.map(e => `<option value="${escapeHtml(e.name)}">${escapeHtml(e.name)}</option>`).join('');
    document.getElementById('ticket-dialog').showModal()
}

function showView(view) {
    const labels = {
        overview: 'Overview',
        events: 'Event',
        orders: 'Pesanan',
        checkin: 'Check-in',
        customers: 'Pelanggan',
        promos: 'Promo & diskon',
        reports: 'Laporan',
        settings: 'Pengaturan'
    };
    document.querySelectorAll('.nav-item').forEach(a => a.classList.toggle('active', a.dataset.view === view));
    document.getElementById('breadcrumb-current').textContent = labels[view] || 'Overview';
    const overview = view === 'overview';
    document.getElementById('view-overview').classList.toggle('hidden', !overview);
    document.getElementById('view-secondary').classList.toggle('hidden', overview);
    document.getElementById('sidebar').classList.remove('open');
    if (!overview) {
        const title = labels[view];
        document.getElementById('secondary-title').textContent = title;
        const descriptions = {
            events: 'Buat dan kelola event musik, market, serta workshop.',
            orders: 'Pantau reservasi dan kelola transaksi tiket.',
            checkin: 'Validasi e-ticket untuk menyambut pengunjung di lokasi.',
            customers: 'Kenali komunitas dan pelanggan eventmu.',
            promos: 'Atur kode promo dan penawaran spesial tiket.',
            reports: 'Lihat ringkasan penjualan dan performa event.',
            settings: 'Atur workspace dan preferensi organizer.'
        };
        const cards = {
            events: ['Semua event dalam satu tempat', 'Pantau penjualan tiket, reservasi, dan kesiapan eventmu.'],
            orders: ['Semua pesanan tercatat rapi', 'Buat reservasi baru atau cari e-ticket yang sudah terbit.'],
            checkin: ['Check-in lebih mudah', 'Masukkan kode unik e-ticket untuk memvalidasi akses pengunjung.'],
            customers: ['Komunitas di balik setiap event', 'Data pelanggan dari semua reservasi tersimpan di satu workspace.'],
            promos: ['Buat penawaran spesial', 'Kelola diskon tiket untuk membangun antusiasme event.'],
            reports: ['Performa event, sekilas pandang', 'Pantau transaksi dan penjualan tiket dari dashboard.'],
            settings: ['Workspace yang siap bekerja', 'Pengaturan organisasi dan preferensi tersimpan di sini.']
        };
        document.getElementById('secondary-description').textContent = descriptions[view];
        document.getElementById('secondary-card-title').textContent = cards[view][0];
        document.getElementById('secondary-card-copy').textContent = cards[view][1];
        const action = document.getElementById('secondary-action');
        action.innerHTML = view === 'orders' ? '<span>＋</span> Buat reservasi' : view === 'checkin' ? '<span>⊞</span> Check-in' : '<span>＋</span> Buat event';
        document.getElementById('secondary-go').textContent = view === 'orders' ? 'Buat reservasi →' : view === 'checkin' ? 'Mulai check-in →' : view === 'events' ? 'Lihat event aktif →' : 'Kembali ke overview →';
    }
}

document.getElementById('event-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('event-name').value.trim(),
        category = document.getElementById('event-category').value, date = document.getElementById('event-date').value,
        location = document.getElementById('event-location').value.trim(),
        price = Number(document.getElementById('event-price').value);
    const styles = {Musik: ['♫', 'music'], Market: ['✿', 'market'], Workshop: ['◒', 'workshop']};
    const [icon, style] = styles[category];
    events.unshift({
        id: `EV-${String(Date.now()).slice(-5)}`,
        name,
        category,
        date,
        location,
        price,
        sold: 0,
        capacity: 100,
        status: 'Penjualan aktif',
        icon,
        style
    });
    persist();
    renderEvents();
    e.target.closest('dialog').close();
    e.target.reset();
    toast('Event baru berhasil dibuat.')
});
document.getElementById('ticket-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('ticket-customer').value.trim(),
        email = document.getElementById('ticket-email').value.trim(),
        event = document.getElementById('ticket-event').value,
        qty = Math.max(1, Math.min(10, Number(document.getElementById('ticket-qty').value)));
    const [tier, priceText] = document.getElementById('ticket-tier').value.split('|'), total = Number(priceText) * qty;
    let code;
    do {
        code = `RG-${crypto.getRandomValues(new Uint32Array(1))[0].toString(16).slice(0, 6).toUpperCase()}`
    } while (orders.some(o => o.code === code));
    const initials = name.split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase();
    orders.unshift({
        id: `ORD-${Date.now().toString().slice(-5)}`,
        name,
        initials,
        avatar: 'c2',
        event,
        date: new Date().toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }) + ', ' + new Date().toLocaleTimeString('id-ID', {hour: '2-digit', minute: '2-digit'}),
        qty,
        total,
        status: 'Berhasil',
        code,
        email,
        tier
    });
    const eventData = events.find(ev => ev.name === event);
    if (eventData) eventData.sold += qty;
    persist();
    renderOrders(document.getElementById('order-search').value);
    renderEvents();
    e.target.closest('dialog').close();
    e.target.reset();
    document.getElementById('ticket-qty').value = '1';
    toast(`E-ticket ${code} berhasil dibuat untuk ${name}.`)
});
document.getElementById('checkin-form').addEventListener('submit', e => {
    e.preventDefault();
    const code = document.getElementById('checkin-code').value.trim().toUpperCase(),
        result = document.getElementById('checkin-result'), order = orders.find(o => o.code.toUpperCase() === code);
    result.classList.remove('hidden', 'error');
    if (order) {
        result.innerHTML = `✓ <b>Tiket valid — ${escapeHtml(order.name)}</b><br>${escapeHtml(order.event)} · ${order.qty} tiket · ${escapeHtml(order.status)}`;
        if (order.checkedIn) result.innerHTML = `⚠ <b>Tiket sudah digunakan</b><br>${escapeHtml(order.name)} · ${escapeHtml(order.event)}`; else {
            order.checkedIn = true;
            persist()
        }
    } else {
        result.classList.add('error');
        result.textContent = 'Kode tiket tidak ditemukan. Periksa kembali kode e-ticket.'
    }
    document.getElementById('checkin-code').focus()
});
document.querySelectorAll('.nav-item').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    showView(a.dataset.view)
}));
document.getElementById('create-event').addEventListener('click', () => document.getElementById('event-dialog').showModal());
document.getElementById('see-events').addEventListener('click', () => showView('events'));
document.getElementById('all-orders').addEventListener('click', () => showView('orders'));
document.getElementById('order-search').addEventListener('input', e => renderOrders(e.target.value));
document.getElementById('order-filter').addEventListener('click', () => {
    const pending = orders.filter(o => o.status === 'Menunggu').length;
    toast(`${pending} pesanan sedang menunggu pembayaran.`)
});
document.getElementById('mobile-menu').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('secondary-action').addEventListener('click', () => {
    const view = document.querySelector('.nav-item.active')?.dataset.view;
    if (view === 'orders') openTickets(); else if (view === 'checkin') document.getElementById('checkin-dialog').showModal(); else document.getElementById('event-dialog').showModal()
});
document.getElementById('secondary-go').addEventListener('click', () => {
    const view = document.querySelector('.nav-item.active')?.dataset.view;
    if (view === 'orders') openTickets(); else if (view === 'checkin') document.getElementById('checkin-dialog').showModal(); else if (view === 'events') showView('overview'); else showView('overview')
});
document.getElementById('sales-period').addEventListener('click', () => toast('Ringkasan menampilkan penjualan 7 hari terakhir.'));
document.getElementById('today-date').addEventListener('click', () => toast(new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
})));
document.getElementById('stat-tickets').textContent = orders.reduce((n, o) => n + o.qty, 0).toLocaleString('id-ID');
renderEvents();
renderOrders();
document.querySelector('.page-heading .eyebrow').innerHTML = `<span class="live-dot"></span> ${new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
}).toUpperCase()}`;