const LUNCH_COMBOS = [
    ["soup", "main", "salad", "drink"],
    ["soup", "main", "drink"],
    ["soup", "salad", "drink"],
    ["main", "salad", "drink"],
    ["main", "drink"]
];

const MESSAGES = {
    empty: "Ничего не выбрано. Выберите блюда для заказа",
    drink: "Выберите напиток",
    main: "Выберите главное блюдо/салат/стартер",
    soupOrMain: "Выберите суп или главное блюдо",
    mainOnly: "Выберите главное блюдо"
};

function matchesCombo(categories) {
    return LUNCH_COMBOS.some((combo) => {
        const chosen = categories.filter((item) => item !== "dessert");

        return combo.every((item) => chosen.includes(item))
            && chosen.every((item) => combo.includes(item));
    });
}

function isOrderValid() {
    return matchesCombo(getSelectedCategories());
}

function getMessageText(categories) {
    const hasSoup = categories.includes("soup");
    const hasMain = categories.includes("main");
    const hasSalad = categories.includes("salad");
    const hasDrink = categories.includes("drink");

    if (categories.length === 0) {
        return MESSAGES.empty;
    }

    if (hasSalad && !hasSoup && !hasMain) {
        return MESSAGES.soupOrMain;
    }

    if (hasSoup && !hasMain && !hasSalad) {
        return MESSAGES.main;
    }

    if (!hasSoup && !hasMain && !hasSalad) {
        return MESSAGES.mainOnly;
    }

    if (!hasDrink) {
        return MESSAGES.drink;
    }

    return MESSAGES.empty;
}

function showOrderMessage() {
    showMessage(getMessageText(getSelectedCategories()));
}

function validateOrder(event) {
    if (isOrderValid()) {
        return;
    }

    event.preventDefault();
    showOrderMessage();
}
