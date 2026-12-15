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

function getDishesByCategory(category) {
    return dishes
        .filter((dish) => dish.category === category)
        .sort((first, second) => first.name.localeCompare(second.name));
}

function renderCategory(grid, category) {
    const items = getDishesByCategory(category);

    grid.innerHTML = "";
    items.forEach((dish) => {
        grid.append(createDishCard(dish));
    });
}

function renderDishes() {
    const grids = document.querySelectorAll(".dishes-grid");

    grids.forEach((grid) => {
        renderCategory(grid, grid.dataset.grid);
    });
}

renderDishes();
