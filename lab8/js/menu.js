function renderCheckoutPanel() {
    const panel = document.getElementById("checkout-panel");

    if (!panel) {
        return;
    }

    const total = panel.querySelector(".checkout-total-value");
    const link = panel.querySelector(".checkout-link");
    const valid = isOrderValid();

    total.textContent = formatPrice(getTotal());
    panel.hidden = !hasAnySelected();
    link.classList.toggle("checkout-link-disabled", !valid);

    if (valid) {
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
    } else {
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
    }
}

function highlightCards() {
    document.querySelectorAll(".dish-card").forEach((card) => {
        const dish = findDishByKeyword(card.dataset.dish);
        const isSelected = dish && getSelectedDish(dish.category) === dish;

        card.classList.toggle("dish-card-selected", Boolean(isSelected));
    });
}

function updateMenu() {
    highlightCards();
    renderCheckoutPanel();
}

function selectDish(keyword) {
    const dish = findDishByKeyword(keyword);

    if (!dish) {
        return;
    }

    setSelectedDish(dish.category, dish);
    updateMenu();
}

function handleCheckoutLink(event) {
    const link = event.currentTarget;

    if (link.getAttribute("aria-disabled") === "true") {
        event.preventDefault();
        showOrderMessage();
    }
}

async function initMenuPage() {
    try {
        await loadDishes();
    } catch (exception) {
        console.error(exception);
        showLoadError();
        return;
    }

    setDishCardHandler((dish) => {
        selectDish(dish.keyword);
    });
    renderSections();
    initFilters();
    restoreSelected();
    updateMenu();
    document.querySelector(".checkout-link")
        .addEventListener("click", handleCheckoutLink);
}

initMenuPage();
