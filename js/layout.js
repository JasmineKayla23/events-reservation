const loadComponent = async (selector, file) => {
  const element = document.querySelector(selector);
  if (!element) {
    return;
  }
  try {
    const response = await fetch(file);
    if (!response.ok) {
      throw new Error(`Failed to load ${file} (${response.status})`);
    }
    element.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
};

const initLayout = async () => {
  console.log("Init Layout running....");
  const results = await Promise.allSettled([
    loadComponent(".site-nav", "/navbar.html"),
    loadComponent(".beranda-container", "/header.html"),
    loadComponent(".ticket-container", "/tiket-saya.html"),
    loadComponent(".footer", "/footer.html"),
    loadComponent(".sidebar-container", "/sidebar.html"),
    loadComponent(".sitebar_container", "/sidebar.html"),
    loadComponent(".footer_container", "/footer.html"),

    // ticketContainer.html
    loadComponent(".tc-nav", "/navbar.html"),
    loadComponent(".tc-content", "/tiket-saya.html"),
    loadComponent(".tc-footer", "/footer.html"),
  ]);

  // call ticket and event function
  safeRun(renderCards);
  safeRun(renderMyTicket);
};

initLayout();

// function to render my ticket cards
const myTicketCard = () => {
  const tickets = DB.get("orderItems") || [];
  return tickets.map(
    (ticket) =>
      `<article class="ticket">
      <div class="ticket__main">
        <div class="ticket__info">
          <span class="badge badge--category">${ticket.category}</span>
          <h2 class="ticket__event">${ticket.name}</h2>
          <p class="ticket__meta">
            ${ticket.date}<br>
            ${ticket.location}
          </p>
          <div class="ticket__holder">
            <p class="ticket__name">${ticket.userId}</p>
            <p class="ticket__type">${ticket.ticketType}</p>
          </div>
        </div>

        <svg class="ticket__qr" viewBox="0 0 15 15" role="img" aria-label="QR code tiket" shape-rendering="crispEdges">
          <!-- finder patterns -->
          <g fill="currentColor">
            <rect x="0" y="0" width="7" height="7"/>
            <rect x="8" y="0" width="7" height="7"/>
            <rect x="0" y="8" width="7" height="7"/>
          </g>
          <g fill="#fff">
            <rect x="1" y="1" width="5" height="5"/>
            <rect x="9" y="1" width="5" height="5"/>
            <rect x="1" y="9" width="5" height="5"/>
          </g>
          <g fill="currentColor">
            <rect x="2" y="2" width="3" height="3"/>
            <rect x="10" y="2" width="3" height="3"/>
            <rect x="2" y="10" width="3" height="3"/>
            <!-- data modules -->
            <rect x="8" y="7" width="1" height="1"/>
            <rect x="12" y="8" width="1" height="1"/>
            <rect x="9" y="9" width="1" height="1"/>
            <rect x="12" y="10" width="1" height="1"/>
            <rect x="8" y="11" width="1" height="1"/>
            <rect x="10" y="12" width="1" height="1"/>
            <rect x="13" y="12" width="1" height="1"/>
            <rect x="7" y="13" width="1" height="1"/>
            <rect x="11" y="13" width="1" height="1"/>
          </g>
        </svg>
      </div>

      <div class="ticket__divider" aria-hidden="true"></div>

      <div class="ticket__footer">
        <div>
          <p class="ticket__label">Kode tiket</p>
          <p class="ticket__code">${ticket.orderId}</p>
        </div>
        <span class="badge badge--status">${ticket.status}</span>
      </div>
    </article>`,
  );
};

const eventsCard = () => {
  const events = DB.get("events");
  return events
    .map(
      (event) => `
    <article class="card-outer" id="${event.id}">
      <div class="market-card">
        <span class="badge">${event.category}</span>
        <h3>${event.name}</h3>
        <p class="meta">${event.date}<br />${event.location}</p>
        <div class="divider" aria-hidden="true"></div>
        <div class="ticket-row">
          <div>
            <p class="label">Mulai dari</p>
            <p class="price">Rp ${event.price}</p>
          </div>
          <a href="pilihTiket.html" class="btn">Lihat tiket</a>
        </div>
      </div>
    </article>`,
    )
    .join("");
};

function renderMyTicket() {
  const ticketContainer = document.querySelector(".my-ticket");
  if (!ticketContainer) return;
  ticketContainer.innerHTML = myTicketCard();
}

function renderCards() {
  const cards = document.querySelector("#carousel");
  if (!cards) return;
  try {
    cards.innerHTML = eventsCard();
  } catch (err) {
    console.error(`Failed to execute this function ${err}`);
  }
}

// dynamic navbar active state
const setActiveNav = () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".navbar__link");
  navLinks.forEach((link) => {
    // remove class from all links first
    link.classList.remove("navbar__link--active");
    link.removeAttribute("aria-current");
    const href = link.getAttribute("href").toLocaleLowerCase();
    if (href === currentPath) {
      link.classList.add("navbar__link--active");
    }
  });
};

setActiveNav();

// safe run function one's not kills the other
const safeRun = (fn) => {
  try {
    fn();
  } catch (err) {
    console.error(`Failed Run ${fn} = ${err}`);
  }
};
