// =========================================================
// script.js  -  Read more -> Wikipedia, gallery lightbox, nav highlight
// Each key must match the <h2 class="nameDistiation"> text in index.html.
// The value is what gets searched on Wikipedia. If an article with that exact
// title exists, Wikipedia opens it directly; otherwise it shows search results.
// =========================================================

const wikiSearch = {
    "Angkor Wat Temple": "Angkor Wat",
    "Ta Prohm Temple": "Ta Prohm",
    "Bayon Temple": "Bayon",
    "Preah Vihear Temple": "Preah Vihear Temple",
    "Koh Rong Island": "Koh Rong",
    "Koh Rong Sanloem": "Koh Rong Sanloem",
    "Koh Tonsay(Rabbit Island)": "Koh Tonsay",
    "Otres Beach": "Otres Beach Sihanoukville",
    "Bokor Mountain": "Bokor National Park",
    "Kirirom National Park": "Kirirom National Park",
    "Bousra Waterfall": "Bou Sra Waterfall",
    "Tatai Waterfall": "Tatai Waterfall",
    "Yeak Laom Lake": "Yeak Laom Lake",
    "Chi Phat Community-Based Ecotourism": "Chi Phat Cambodia",
    "Virachey National Park": "Virachey National Park",
    "Osoam (O'Som) Community": "O'Som Pursat",
    "Tonlé Sap Lake": "Tonlé Sap",
    "Kampi Irrawaddy Dolphin Watching Site": "Kampi Irrawaddy dolphin Kratié",
    "Koh Trong Island": "Koh Trong",
    "Floating Villages": "Floating villages Kampong Chhnang",
    "Royal Palace": "Royal Palace, Phnom Penh",
    "National Museum of Cambodia": "National Museum of Cambodia",
    "Phnom Oudong (Oudong Mountain)": "Oudong",
    "Phnom Chisor Temple": "Phnom Chisor"
};

function wikiUrl(term) {
    return "https://en.wikipedia.org/wiki/Special:Search?go=Go&search=" + encodeURIComponent(term);
}

// ---------- Read more -> Wikipedia (opens in a new tab) ----------

document.querySelectorAll(".imageDestination").forEach((card) => {
    const link = card.querySelector(".readMoreText");
    const name = card.querySelector(".nameDistiation").textContent.trim();
    const term = wikiSearch[name] || name;

    link.href = wikiUrl(term);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Read more about " + name + " on Wikipedia (opens in a new tab)");
});

// ---------- Gallery lightbox ----------

const modal = document.createElement("div");
modal.className = "modal lightbox";
modal.setAttribute("role", "dialog");
modal.setAttribute("aria-modal", "true");
modal.innerHTML = `
    <div class="modalCard">
        <button class="modalClose" aria-label="Close">&times;</button>
        <img src="" alt="">
    </div>`;
document.body.appendChild(modal);

const modalImg = modal.querySelector("img");
let lastFocused = null;

function openLightbox(src, alt) {
    lastFocused = document.activeElement;
    modalImg.src = src;
    modalImg.alt = alt;
    modal.classList.add("open");
    document.body.classList.add("modal-open");
    modal.querySelector(".modalClose").focus();
}

function closeLightbox() {
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
}

modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".modalClose")) closeLightbox();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeLightbox();
});

document.querySelectorAll(".gallryImage").forEach((box) => {
    box.addEventListener("click", () => {
        const img = box.querySelector("img");
        openLightbox(img.src, img.alt || "Cambodia gallery photo");
    });
});

// ---------- "Explore Destination" button scrolls down ----------

const exploreBtn = document.querySelector(".homeButton");
if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        document.getElementById("destination").scrollIntoView({ behavior: "smooth" });
    });
}

// ---------- Highlight the current section in the menu ----------

const sections = ["Home", "destination", "bestTime", "Gallery", "Contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
const navLinks = document.querySelectorAll(".menu a");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navLinks.forEach((a) =>
                    a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
                );
            }
        });
    },
    { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => observer.observe(s));