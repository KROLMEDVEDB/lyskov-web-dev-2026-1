const selected = {};

CATEGORIES.forEach((category) => {
    selected[category.key] = null;
});

function findDish(keyword) {
    return dishes.find((dish) => dish.keyword === keyword);
}

function getFieldName(category) {
    return category === "main" ? "main_course" : category;
}

function getTotal() {
    return CATEGORIES.reduce((sum, category) => {
        const dish = selected[category.key];

        return dish ? sum + dish.price : sum;
    }, 0);
}

function renderOrderGroups() {
    const container = document.getElementById("order-selected");

    container.innerHTML = "";
    CATEGORIES.forEach((category) => {
        const group = document.createElement("div");
        const title = document.createElement("p");
        const line = document.createElement("p");
        const name = document.createElement("span");
        const price = document.createElement("span");
        const dish = selected[category.key];

        group.className = "order-group";
        group.dataset.group = category.key;
        title.className = "order-group-title";
        title.textContent = category.caption;
        line.className = "order-group-dish";
        name.className = "order-dish-name";
        price.className = "order-dish-price";

        if (dish) {
            name.textContent = dish.name;
            price.textContent = dish.price + " ₽";
        } else {
            name.textContent = category.empty;
        }

        line.append(name, price);
        group.append(title, line);
        container.append(group);
    });
}

function renderHiddenFields() {
    const container = document.getElementById("order-hidden");

    container.innerHTML = "";
    CATEGORIES.forEach((category) => {
        const input = document.createElement("input");
        const dish = selected[category.key];

        input.type = "hidden";
        input.id = getFieldName(category.key);
        input.name = getFieldName(category.key);
        input.value = dish ? dish.keyword : "";
        container.append(input);
    });
}

function updateOrderView() {
    const selectedBlock = document.getElementById("order-selected");
    const totalBlock = document.getElementById("order-total");
    const totalValue = totalBlock.querySelector(".order-total-value");
    const empty = document.getElementById("order-empty");
    const total = getTotal();
    const hasAny = CATEGORIES.some((category) => selected[category.key]);

    renderOrderGroups();
    renderHiddenFields();

    totalValue.textContent = total + " ₽";
    empty.hidden = hasAny;
    selectedBlock.hidden = !hasAny;
    totalBlock.hidden = !hasAny;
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
        CATEGORIES.forEach((category) => {
            selected[category.key] = null;
        });
        setTimeout(() => {
            highlightCards();
            updateOrderView();
        }, 0);
    });

    updateOrderView();
}

initOrder();
