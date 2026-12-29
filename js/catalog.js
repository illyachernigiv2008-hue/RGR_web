// js/catalog.js — пошук за назвою і фільтр за типом товару в каталозі
"use strict";

const controls = document.getElementById("catalog-controls");
const searchInput = document.getElementById("catalog-search");
const filterButtons = controls.querySelectorAll("[data-filter]");
const countText = document.getElementById("catalog-count");
const emptyText = document.getElementById("catalog-empty");

// нижній регістр, без апострофів і лапок: "man’s" та "man's" мають збігатися
function normalize(text) {
    return text
        .toLowerCase()
        .replace(/['’ʼ`"«»“”]/g, "")
        .trim();
}

const cards = Array.from(document.querySelectorAll("#catalog-list [data-type]"), (element) => ({
    element,
    type: element.dataset.type,
    title: normalize(element.dataset.title),
}));

let activeType = "all";

function updateCatalog() {
    const words = normalize(searchInput.value).split(/\s+/);
    let found = 0;

    cards.forEach((card) => {
        const typeMatches = activeType === "all" || card.type === activeType;
        const titleMatches = words.every((word) => card.title.includes(word));
        const visible = typeMatches && titleMatches;

        card.element.hidden = !visible;
        if (visible) {
            found += 1;
        }
    });

    countText.textContent = `Знайдено товарів: ${found}`;
    emptyText.hidden = found > 0;
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeType = button.dataset.filter;

        filterButtons.forEach((item) => {
            const isActive = item === button;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });

        updateCatalog();
    });
});

searchInput.addEventListener("input", updateCatalog);

// Enter у полі пошуку не повинен перезавантажувати сторінку
controls.addEventListener("submit", (event) => event.preventDefault());

controls.hidden = false;
updateCatalog();
