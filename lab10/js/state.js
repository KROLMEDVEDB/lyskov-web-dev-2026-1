const selected = {};

CATEGORIES.forEach((category) => {
    selected[category.key] = null;
});

function readOrder() {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
        return {};
    }

    try {
        const parsed = JSON.parse(raw);

        return parsed && typeof parsed === "object" ? parsed : {};
    } catch (exception) {
        console.error("Не удалось прочитать заказ", exception);
        return {};
    }
}

function writeOrder(order) {
    const clean = {};

    CATEGORIES.forEach((category) => {
        const dishId = Number(order[category.key]);

        if (dishId) {
            clean[category.key] = dishId;
        }
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
}

function saveSelected() {
    const order = {};

    CATEGORIES.forEach((category) => {
        if (selected[category.key]) {
            order[category.key] = selected[category.key].id;
        }
    });

    writeOrder(order);
}

function restoreSelected() {
    const order = readOrder();

    CATEGORIES.forEach((category) => {
        selected[category.key] = findDishById(order[category.key]);
    });
}

function getSelectedDish(category) {
    return selected[category] || null;
}

function setSelectedDish(category, dish) {
    selected[category] = dish;
    saveSelected();
}

function removeSelectedDish(category) {
    selected[category] = null;
    saveSelected();
}

function getTotal() {
    return CATEGORIES.reduce((sum, category) => {
        const dish = selected[category.key];

        return dish ? sum + dish.price : sum;
    }, 0);
}

function hasAnySelected() {
    return CATEGORIES.some((category) => selected[category.key]);
}

function getSelectedCategories() {
    return CATEGORIES
        .filter((category) => selected[category.key])
        .map((category) => category.key);
}
