const loadComponent = async (selector, file) => {
  const element = document.querySelector(selector);

  if (!element) {
    console.error(`Element "${selector}" not found`);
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
  await Promise.all([
    loadComponent(".navbar", "/navbar.html"),
    loadComponent(".beranda-container", "/header.html"),
    loadComponent(".card-section", "/card.html"),
    loadComponent(".ticket-container", "/tiket-saya.html"),
    loadComponent(".footer", "/footer.html"),
    loadComponent(".sidebar-container", "/sidebar.html"),
  ]);

  renderCard();
};

initLayout();

// render events card
const handleGetEvents = () => {
  return initialEvents
    .map(
      (event) => `
      <div class="carousel" id="carousel"
       <article class="card-outer" id="w2">
            <div class="card">
                <span class="badge">${event.category}</span>
                <h3>${event.name}</h3>
                <p class="meta">${event.date}</p>
                <div class="divider"></div>
                <p class="label">Mulai s</p>
                <p class="price">Rp ${event.price}</p>
                <a href="pilihTiket.html" class="btn">Lihat tiket</a>
            </div>
        </article>
        </div>
      `,
    )
    .join("");
};

function renderCard() {
  const card = document.querySelector(".card-container");
  if (!card) {
    console.log("elemen .card-container tdk ditemukan");
    return;
  }

  card.innerHTML = handleGetEvents();
}
