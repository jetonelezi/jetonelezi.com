const GOOGLE_PLACE_ID = "";
const GOOGLE_MAPS_API_KEY = "";
const MENU_URL = "";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/bQ9ip9v1hCNsXm3TA";

const MENU_ITEMS = {
  "soft-drinks": {
    title: "Pije freskuese",
    items: [
      { name: "Ujë mineral 0.5 L", price: 50 },
      { name: "Coca-Cola 0.25 L", price: 80 },
      { name: "Fanta 0.25 L", price: 80 },
      { name: "Lëng portokalli", price: 120 }
    ]
  },
  "hot-drinks": {
    title: "Pije të nxehta",
    items: [
      { name: "Espresso", price: 70 },
      { name: "Macchiato", price: 80 },
      { name: "Cappuccino", price: 110 },
      { name: "Çaj", price: 70 }
    ]
  },
  salads: {
    title: "Sallata",
    items: [
      { name: "Sallatë Shopska", price: 180 },
      { name: "Sallatë greke", price: 220 },
      { name: "Sallatë Cezar", price: 280 }
    ]
  },
  focaccia: {
    title: "Fokaçe",
    items: [
      { name: "Fokaçe klasike", price: 150 },
      { name: "Fokaçe me djathë", price: 220 },
      { name: "Fokaçe me proshutë", price: 250 }
    ]
  },
  pasta: {
    title: "Pasta",
    items: [
      { name: "Spaghetti Bolognese", price: 300 },
      { name: "Penne Alfredo", price: 320 },
      { name: "Spaghetti Carbonara", price: 330 }
    ]
  },
  pizza: {
    title: "Pizza",
    items: [
      { name: "Margherita", price: 280 },
      { name: "Capricciosa", price: 350 },
      { name: "Quattro Formaggi", price: 390 },
      { name: "Pizza Pepperoni", price: 370 }
    ]
  },
  meat: {
    title: "Mishrat",
    items: [
      { name: "Fileto pule në skarë", price: 350 },
      { name: "Qebapë, porcion", price: 320 },
      { name: "Mish i përzier në skarë", price: 550 }
    ]
  },
  desserts: {
    title: "Ëmbëlsira",
    items: [
      { name: "Tiramisu", price: 180 },
      { name: "Cheesecake", price: 200 },
      { name: "Pancakes", price: 180 }
    ]
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const qrModal = document.querySelector("#qr-modal");
const qrContainer = document.querySelector("#qrcode");
const qrStatus = document.querySelector("#qr-status");
const menuModal = document.querySelector("#menu-modal");
const menuTitle = document.querySelector("#menu-dialog-title");
const menuItemList = document.querySelector("#menu-item-list");

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Hap menynë" : "Mbyll menynë");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Hap menynë");
    mainNav.classList.remove("is-open");
  });
});

function openQrModal() {
  qrModal.classList.add("is-open");
  qrModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  qrContainer.replaceChildren();

  const menuUrl = MENU_URL || `${window.location.origin}${window.location.pathname}#menu`;
  if (!MENU_URL && window.location.protocol === "file:") {
    qrStatus.textContent = "Vendosni adresën e faqes pasi të publikohet online, që QR të hapet në telefon.";
    return;
  }
  if (typeof QRCode === "undefined") {
    qrStatus.textContent = "Kodi nuk u ngarkua. Kontrolloni lidhjen me internetin dhe provoni përsëri.";
    return;
  }

  new QRCode(qrContainer, {
    text: menuUrl,
    width: 180,
    height: 180,
    colorDark: "#20372c",
    colorLight: "#fbf9f4",
    correctLevel: QRCode.CorrectLevel.H
  });
  qrStatus.textContent = window.location.protocol === "file:"
    ? "Publikojeni faqen online që ky QR të hapet nga telefonat."
    : "Kodi QR hap menynë në këtë faqe.";
}

function closeQrModal() {
  qrModal.classList.remove("is-open");
  qrModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function openMenuModal(categoryKey) {
  const category = MENU_ITEMS[categoryKey];
  if (!category) {
    console.error(`Menu category "${categoryKey}" is not configured.`);
    return;
  }

  menuTitle.textContent = category.title;
  menuItemList.replaceChildren();
  category.items.forEach((item) => {
    const row = document.createElement("li");
    row.className = "menu-item";
    const name = document.createElement("span");
    name.textContent = item.name;
    const price = document.createElement("span");
    price.className = "menu-item-price";
    price.textContent = `${item.price} ден.`;
    row.append(name, price);
    menuItemList.append(row);
  });

  menuModal.classList.add("is-open");
  menuModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeMenuModal() {
  menuModal.classList.remove("is-open");
  menuModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

document.querySelectorAll(".qr-open").forEach((button) => {
  button.addEventListener("click", openQrModal);
});
document.querySelector(".qr-close").addEventListener("click", closeQrModal);
document.querySelectorAll("[data-menu-category]").forEach((button) => {
  button.addEventListener("click", () => openMenuModal(button.dataset.menuCategory));
});
document.querySelector(".menu-close").addEventListener("click", closeMenuModal);
qrModal.addEventListener("click", (event) => {
  if (event.target === qrModal) closeQrModal();
});
menuModal.addEventListener("click", (event) => {
  if (event.target === menuModal) closeMenuModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && qrModal.classList.contains("is-open")) closeQrModal();
  if (event.key === "Escape" && menuModal.classList.contains("is-open")) closeMenuModal();
});

function renderGoogleReviews(place) {
  const container = document.querySelector("#google-reviews");
  const reviews = place.reviews || [];
  const mapsLink = place.googleMapsURI || GOOGLE_MAPS_URL;
  document.querySelector("#google-review-link").href = mapsLink;
  document.querySelector("#maps-link").href = mapsLink;
  document.querySelector("#reviews-config-note").hidden = true;

  const summary = document.createElement("div");
  summary.className = "google-rating";
  const rating = Number(place.rating);
  const stars = document.createElement("span");
  stars.className = "stars";
  stars.textContent = "★".repeat(Math.max(0, Math.min(5, Math.round(rating || 0))));
  const ratingText = document.createElement("strong");
  ratingText.textContent = Number.isFinite(rating) ? rating.toFixed(1) : "—";
  const countText = document.createElement("span");
  countText.textContent = `${place.userRatingCount || 0} vlerësime`;
  summary.append(stars, ratingText, countText);

  const list = document.createElement("div");
  list.className = "review-list";
  reviews.slice(0, 3).forEach((review) => {
    const card = document.createElement("article");
    card.className = "review-card";
    const header = document.createElement("div");
    header.className = "review-card-header";
    const author = document.createElement("span");
    author.textContent = review.authorAttribution?.displayName || "Vizitor";
    const date = document.createElement("span");
    date.textContent = review.relativePublishTimeDescription || "";
    const reviewStars = document.createElement("span");
    reviewStars.className = "stars";
    reviewStars.textContent = "★".repeat(Math.max(0, Math.min(5, Math.round(review.rating || 0))));
    const text = document.createElement("p");
    text.textContent = review.text?.text || "Pa koment të shkruar.";
    header.append(author, date);
    card.append(header, reviewStars, text);
    list.append(card);
  });

  container.replaceChildren(summary, list);
}

async function loadGoogleReviews() {
  if (!GOOGLE_PLACE_ID || !GOOGLE_MAPS_API_KEY) return;

  try {
    const { Place } = await google.maps.importLibrary("places");
    const place = new Place({ id: GOOGLE_PLACE_ID });
    await place.fetchFields({
      fields: ["displayName", "rating", "userRatingCount", "reviews", "googleMapsURI"]
    });
    renderGoogleReviews(place);
  } catch (error) {
    const container = document.querySelector("#google-reviews");
    const message = document.createElement("p");
    message.className = "reviews-placeholder";
    message.textContent = "Vlerësimet nga Google Maps nuk mundën të ngarkohen. Provoni përsëri më vonë.";
    container.replaceChildren(message);
    console.error("Google Maps reviews could not be loaded:", error);
  }
}

function initializeGoogleReviews() {
  if (!GOOGLE_PLACE_ID || !GOOGLE_MAPS_API_KEY) return;
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&loading=async&v=weekly`;
  script.async = true;
  script.onload = loadGoogleReviews;
  script.onerror = () => {
    document.querySelector("#reviews-config-note").textContent = "Lidhja me Google Maps nuk u ngarkua. Kontrolloni API key dhe konfigurimin e Google Cloud.";
  };
  document.head.append(script);
}

document.querySelector("#google-review-link").href = GOOGLE_MAPS_URL;
document.querySelector("#maps-link").href = GOOGLE_MAPS_URL;
initializeGoogleReviews();
