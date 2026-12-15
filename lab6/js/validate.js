const LUNCH_COMBOS = [
    ["soup", "main", "salad", "drink"],
    ["soup", "main", "drink"],
    ["soup", "salad", "drink"],
    ["main", "salad", "drink"],
    ["main", "drink"]
];

const NOTIFICATIONS = {
    empty: "Ничего не выбрано. Выберите блюда для заказа",
    drink: "Выберите напиток",
    main: "Выберите главное блюдо/салат/стартер",
    soupOrMain: "Выберите суп или главное блюдо",
    mainOnly: "Выберите главное блюдо"
};

function getSelectedCategories() {
    return CATEGORIES
        .filter((category) => selected[category.key])
        .map((category) => category.key);
}

function matchesCombo(categories) {
    return LUNCH_COMBOS.some((combo) => {
        const withoutDessert = categories.filter((item) => item !== "dessert");

        return combo.every((item) => withoutDessert.includes(item))
            && withoutDessert.every((item) => combo.includes(item));
    });
}

function getNotificationText(categories) {
    const hasSoup = categories.includes("soup");
    const hasMain = categories.includes("main");
    const hasSalad = categories.includes("salad");
    const hasDrink = categories.includes("drink");

    if (categories.length === 0) {
        return NOTIFICATIONS.empty;
    }

    if (hasSalad && !hasSoup && !hasMain) {
        return NOTIFICATIONS.soupOrMain;
    }

    if (hasSoup && !hasMain && !hasSalad) {
        return NOTIFICATIONS.main;
    }

    if (!hasSoup && !hasMain && !hasSalad) {
        return NOTIFICATIONS.mainOnly;
    }

    if (!hasDrink) {
        return NOTIFICATIONS.drink;
    }

    return NOTIFICATIONS.empty;
}

function showNotification(text) {
    const oldNotification = document.querySelector(".notification");

    if (oldNotification) {
        oldNotification.remove();
    }

    const notification = document.createElement("div");
    const message = document.createElement("p");
    const button = document.createElement("button");

    notification.className = "notification";
    message.className = "notification-text";
    message.textContent = text;
    button.className = "notification-button";
    button.type = "button";
    button.textContent = "Окей";
    button.addEventListener("click", () => {
        notification.remove();
    });

    notification.append(message, button);
    document.body.append(notification);
}

function validateOrder(event) {
    const categories = getSelectedCategories();

    if (matchesCombo(categories)) {
        return;
    }

    event.preventDefault();
    showNotification(getNotificationText(categories));
}

function initValidation() {
    const form = document.querySelector(".order-form");

    form.addEventListener("submit", validateOrder);
}

initValidation();
