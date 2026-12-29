// js/order.js: форма замовлення (демонстраційний режим, дані нікуди не надсилаються)
"use strict";

const form = document.querySelector("#order-form");
const productSelect = form.querySelector("#product");
const sizeSelect = form.querySelector("#size");
const submitButton = form.querySelector("[type='submit']");
const orderStatus = document.querySelector("#order-status");

function addSizeOption(text, value) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    sizeSelect.append(option);
}

// розміри вибраного товару записані в data-sizes його опції через кому
function updateSizes() {
    const option = productSelect.selectedOptions[0];
    const sizes = option?.dataset.sizes ? option.dataset.sizes.split(",") : [];

    sizeSelect.replaceChildren();
    sizeSelect.disabled = sizes.length === 0;
    sizeSelect.required = sizes.length > 0;

    if (sizes.length === 0) {
        addSizeOption(productSelect.value ? "Без розміру" : "Спершу оберіть товар", "");
        return;
    }
    if (sizes.length > 1) {
        addSizeOption("Оберіть розмір", "");
    }
    sizes.forEach((size) => addSizeOption(size, size));
}

// order.html?item=bmth-tee: невідомі значення ігноруються
function selectProductFromUrl() {
    const slug = new URLSearchParams(window.location.search).get("item");
    const isKnown = [...productSelect.options].some((option) => option.value === slug);

    if (slug && isKnown) {
        productSelect.value = slug;
    }
}

function showStatus(text) {
    const message = document.createElement("p");
    message.className = "alert alert-success mb-0";
    message.textContent = text;
    orderStatus.replaceChildren(message);
}

productSelect.addEventListener("change", updateSizes);

// нове заповнення форми прибирає попереднє повідомлення
form.addEventListener("input", () => orderStatus.replaceChildren());

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    const product = productSelect.selectedOptions[0].textContent;
    const size = sizeSelect.value ? `, розмір: ${sizeSelect.value}` : "";

    form.reset();
    updateSizes();
    showStatus(`Замовлення прийнято в демонстраційному режимі: ${product}${size}. Дані нікуди не надіслано й не збережено.`);
});

selectProductFromUrl();
updateSizes();

// кнопка вимкнена в HTML, щоб без скрипта браузер не додав дані форми до адреси
submitButton.disabled = false;
