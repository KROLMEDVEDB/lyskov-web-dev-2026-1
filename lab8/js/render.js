const activeFilters = {};

let dishCardHandler = null;

function setDishCardHandler(handler) {
    dishCardHandler = handler;
}

function createDishCard(dish, buttonText, onClick) {
    const card = document.createElement("div");
    const image = document.createElement("img");
    const name = document.createElement("p");
    const count = document.createElement("p");
    const price = document.createElement("p");
    const button = document.createElement("button");
    const handler = onClick === undefined ? dishCardHandler : onClick;

    card.className = "dish-card";
    card.dataset.dish = dish.keyword;
    image.className = "dish-image";
    image.src = getDishImage(dish);
    image.alt = dish.name;
    image.width = 300;
    image.height = 200;
    name.className = "dish-name";
    name.textContent = dish.name;
    count.className = "dish-count";
    count.textContent = dish.count;
    price.className = "dish-price";
    price.textContent = formatPrice(dish.price);
    button.className = "dish-button";
    button.type = "button";
    button.textContent = buttonText || "Добавить";

    if (handler) {
        button.addEventListener("click", (event) => {
            event.stopPropagation();
            handler(dish);
        });
    }

    card.append(image, name, count, price, button);

    return card;
}

function getFilteredDishes(category) {
    const kind = activeFilters[category];

    return dishes
        .filter((dish) => dish.category === category)
        .filter((dish) => !kind || dish.kind === kind)
        .slice()
        .sort((first, second) => first.name.localeCompare(second.name));
}

function renderCategory(grid, category) {
    grid.innerHTML = "";
    getFilteredDishes(category).forEach((dish) => {
        grid.append(createDishCard(dish));
    });
}

function renderFilters(section, category) {
    const config = getCategoryConfig(category);
    const container = section.querySelector(".dishes-filters");

    container.innerHTML = "";
    config.filters.forEach((filter) => {
        const button = document.createElement("button");

        button.className = "filter-button";
        button.type = "button";
        button.textContent = filter.caption;
        button.dataset.kind = filter.kind;
        container.append(button);
    });
}

function renderSections() {
    document.querySelectorAll(".dishes").forEach((section) => {
        const category = section.dataset.category;

        renderFilters(section, category);
        renderCategory(section.querySelector(".dishes-grid"), category);
    });
}

function handleFiltersClick(event) {
    const button = event.target.closest(".filter-button");

    if (!button) {
        return;
    }

    const section = button.closest(".dishes");
    const category = section.dataset.category;
    const buttons = section.querySelectorAll(".filter-button");
    const isActive = button.classList.contains("active");

    buttons.forEach((item) => {
        item.classList.remove("active");
    });

    if (isActive) {
        activeFilters[category] = null;
    } else {
        button.classList.add("active");
        activeFilters[category] = button.dataset.kind;
    }

    renderCategory(section.querySelector(".dishes-grid"), category);
}

function initFilters() {
    document.querySelectorAll(".dishes").forEach((section) => {
        section.addEventListener("click", handleFiltersClick);
    });
}
