// fetch event Konser
const eventKonser = () => {

const events = DB.get("events").filter(e => e.kategori === "konser");
const types = DB.get("ticketTypes");
const list = document.getElementById("event-list");

list.innerHTML = events.map(e => {
    const prices = types.filter(t => t.eventId === e.id).map(t => t.harga);
    const from = prices.length ? Util.rupiah(Math.min(...prices)) : "Belum ada tiket";
    return `
    <article class="ticket-card>
     <div class="ticket-card__body">
        <span class="badge badge--${Util.esc(e.kategori)}">${Util.esc(Util.kategoriLabel(e.kategori))}</span>
        <h3 class="ticket-card__title">${Util.esc(e.nama)}</h3>
        <p class="ticket-card__meta">${Util.esc(Util.tanggal(e.tanggal))}</p>
        <p class="ticket-card__meta">${Util.esc(e.vanue)}</p>
    </div>
    <div class='ticket-card__stub">
       <div><span class="ticket-card__label">Mulai dari</span><strong>${Util.esc(from)}</strong></div>
       <a class="btn btn--sm" href="event.html?id=${encodeURIComponent(e.id)}">Lihat tiket</a>
    </div>
</article>`;
}).join('');
}

// fetch event konser


// fetch event pop-market
const eventMarket = () => {
const events = DB.get('events').filter(e => e.kategori === 'market');
const types = DB.get('ticketTypes');
const list = document.getElementById('event-list');


// fetch event pop-market
list.innerHTML = events.map(e => {
    const prices = types.filter(t => t.eventId === e.id).map(t => t.harga);
    const from = prices.length ? Util.rupiah(Math.min(...prices)) : 'Belum ada tiket';
    return `
    <article class ='ticket-card'>
      <div class='ticket-card__body'>
         <span class='badge badge--${Util.esc(e.kategori)}'>${Util.esc(Util.kategorilabel(e.kategori))}</span>
         <h3 class='ticket-card__title'>${Util.esc(e.nama)}</h3>
         <p class='ticket-card__meta'>${Util.esc(Util.tanggal(e.tanggal))}</p>
         <p class='ticket-card__meta'>${Util.esc(e.venue)}</p>
        </div>
        <div class='ticket-card__stub'>
          <div><span class='ticket-card__label'>Mulai dari</span><strong>${Util.esc(from)}</strong></div>
          <a class='btn btn--sm' href='event.html?id=${encodeURIComponent(e.id)}'>Lihat tiket</a>
        </div>
    </article>`;
}).join('');
}


// fetch event workshop
const eventWorkshop = () => {
const events = DB.get('events').filter(e => e.kategori === 'workshop');
const types = DB.get('ticketTypes');
const list = document.getElementById('event-list');

    
// fetch <event-workshop></event-workshop>
list.innerHTML = events.map(e => {
    const prices = types.filter(t => t.eventId === e.id).map(t => t.harga);
    const from = prices.length ? Util.rupiah(Math.min( ... prices)) : 'Belum ada tiket';
    return `
       <article class="ticket-card">
         <div class="ticket-card__body"
           <span class="badge badge--${Util.esc(e.kategori)}">${Util.esc(Util.kategoriLabel(e.kategori))}</span>
           <h3 class="ticket-card__title">${Util.esc(e.nama)}</h3>
           <p class="ticket-card__meta">${Util.esc(Util.tanggal(e.tanggal))}</p>
           <p class="ticket-card__meta">${Util.esc(e.venue)}</p>
         </div>
         <div class="ticket-card__stub">
           <div><span class="ticket-card__label">Mulai dari</span><strong>${Util.esc(from)}</strong></div>
           <a class="btn btn--sm" href="event.html?id=${encodeURIComponent(e.id)}">Lihat tiket</a>
         </div>
       </article>`;
}).join('');
}

eventWorkshop()
// fetch <event-workshop></event-workshop>
eventMarket();
eventKonser();
