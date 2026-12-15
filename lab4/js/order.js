const selected = {
    soup: null,
    main: null,
    drink: null
};

function findDish(keyword) {
    return dishes.find((dish) => dish.keyword === keyword);
}

function updateOrderView() {
    const empty = document.getElementById("order-empty");
    const selectedBlock = document.getElementById("order-selected");
    const groups = document.querySelectorAll(".order-group");
    let total = 0;
    let hasAny = false;

    groups.forEach((group) => {
        const category = group.dataset.group;
        const dish = selected[category];
        const nameElement = group.querySelector(".order-dish-name");
        const priceElement = group.querySelector(".order-dish-price");
        const emptyText = category === "drink"
            ? "Напиток не выбран"
            : "Блюдо не выбрано";

        if (dish) {
            hasAny = true;
            total += dish.price;
            nameElement.textContent = dish.name;
            priceElement.textContent = dish.price + " ₽";
        } else {
            nameElement.textContent = emptyText;
            priceElement.textContent = "";
        }
    });

    const totalElement = document.querySelector(".order-total-value");

    totalElement.textContent = total + " ₽";
    empty.hidden = hasAny;
    selectedBlock.hidden = !hasAny;

    document.getElementById("soup").value = selected.soup
        ? selected.soup.keyword
        : "";
    document.getElementById("main_course").value = selected.main
        ? selected.main.keyword
        : "";
    document.getElementById("drink").value = selected.drink
        ? selected.drink.keyword
        : "";
}

function highlightCards() {
    const cards = document.querySelectorAll(".dish-card");

    cards.forEach((card) => {
        const dish = findDish(card.dataset.dish);
        const isSelected = dish && selected[dish.category] === dish;

        card.classList.toggle("dish-card-selected", Boolean(isSelected));
    });
}

function selectDish(keyword) {
    const dish = findDish(keyword);

    if (!dish) {
        return;
    }

    selected[dish.category] = dish;
    highlightCards();
    updateOrderView();
}


function handleGridClick(event) {
    const button = event.target.closest(".dish-button");

    if (!button) {
        return;
    }

    const card = button.closest(".dish-card");

    selectDish(card.dataset.dish);
}

function initOrder() {
    const grids = document.querySelectorAll(".dishes-grid");

    grids.forEach((grid) => {
        grid.addEventListener("click", handleGridClick);
    });

    const form = document.querySelector(".order-form");

    form.addEventListener("reset", () => {
        selected.soup = null;
        selected.main = null;
        selected.drink = null;
        setTimeout(() => {
            highlightCards();
            updateOrderView();
        }, 0);
    });

    updateOrderView();
}

initOrder();
