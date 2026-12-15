const activeFilters = {};

function createDishCard(dish) {
    const card = document.createElement("div");
    card.className = "dish-card";
    card.dataset.dish = dish.keyword;

    const image = document.createElement("img");
    image.className = "dish-image";
    image.src = IMAGES_BASE + dish.image;
    image.alt = dish.name;
    image.width = 300;
    image.height = 200;

    const name = document.createElement("p");
    name.className = "dish-name";
    name.textContent = dish.name;

    const count = document.createElement("p");
    count.className = "dish-count";
    count.textContent = dish.count;

    const price = document.createElement("p");
    price.className = "dish-price";
    price.textContent = dish.price + " ₽";

    const button = document.createElement("button");
    button.className = "dish-button";
    button.type = "button";
    button.textContent = "Добавить";

    card.append(image, name, count, price, button);

    return card;
}

function getDishes(category, kind) {
    return dishes
        .filter((dish) => dish.category === category)
        .filter((dish) => !kind || dish.kind === kind)
        .sort((first, second) => first.name.localeCompare(second.name));
}

function renderCategory(grid, category) {
    const kind = activeFilters[category];
    const items = getDishes(category, kind);

    grid.innerHTML = "";
    items.forEach((dish) => {
        grid.append(createDishCard(dish));
    });
}

function renderFilters(section, category) {
    const config = CATEGORIES.find((item) => item.key === category);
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
    const sections = document.querySelectorAll(".dishes");

    sections.forEach((section) => {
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
    highlightCards();
}

function initFilters() {
    const sections = document.querySelectorAll(".dishes");

    sections.forEach((section) => {
        section.addEventListener("click", handleFiltersClick);
    });
}

renderSections();
initFilters();
