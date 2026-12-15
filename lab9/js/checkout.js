function renderComposition() {
    const grid = document.getElementById("composition-grid");
    const empty = document.getElementById("composition-empty");
    const chosen = CATEGORIES.filter((category) => {
        return getSelectedDish(category.key);
    });

    grid.innerHTML = "";
    empty.hidden = chosen.length > 0;

    chosen.forEach((category) => {
        const dish = getSelectedDish(category.key);

        grid.append(createDishCard(dish, "Удалить", null));
    });
}

function renderOrderSummary() {
    const container = document.getElementById("order-selected");
    const total = document.getElementById("order-total-value");

    container.innerHTML = "";

    CATEGORIES.forEach((category) => {
        const dish = getSelectedDish(category.key);
        const group = document.createElement("div");
        const title = document.createElement("p");
        const line = document.createElement("p");
        const name = document.createElement("span");
        const price = document.createElement("span");

        group.className = "order-group";
        title.className = "order-group-title";
        title.textContent = category.caption;
        line.className = "order-group-dish";
        name.className = "order-dish-name";
        price.className = "order-dish-price";

        if (dish) {
            name.textContent = dish.name;
            price.textContent = formatPrice(dish.price);
        } else if (category.key === "main") {
            name.textContent = "Не выбрано";
        } else {
            name.textContent = "Не выбран";
        }

        line.append(name, price);
        group.append(title, line);
        container.append(group);
    });

    total.textContent = formatPrice(getTotal());
}

function updateCheckout() {
    renderComposition();
    renderOrderSummary();
}

function handleCompositionClick(event) {
    const button = event.target.closest(".dish-button");

    if (!button) {
        return;
    }

    const card = button.closest(".dish-card");
    const dish = findDishByKeyword(card.dataset.dish);

    if (!dish) {
        return;
    }

    removeSelectedDish(dish.category);
    updateCheckout();
}

function toggleTimeField() {
    const byTime = document.getElementById("by_time");
    const time = document.getElementById("delivery_time");

    time.required = byTime.checked;
}

function getClientData(form) {
    const fields = form.elements;

    return {
        fullName: fields.full_name.value.trim(),
        email: fields.email.value.trim(),
        subscribe: fields.subscribe.checked,
        phone: fields.phone.value.trim(),
        address: fields.delivery_address.value.trim(),
        deliveryType: fields.delivery_type.value,
        deliveryTime: fields.delivery_time.value,
        comment: fields.comment.value.trim()
    };
}

function getCart() {
    const cart = {};

    CATEGORIES.forEach((category) => {
        cart[category.key] = getSelectedDish(category.key);
    });

    return cart;
}

function setLoading(loading) {
    const button = document.querySelector(".form-button-submit");

    button.disabled = loading;
    button.textContent = loading ? "Отправляем..." : "Отправить";
}

async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = getClientData(form);

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    if (!isOrderValid()) {
        showOrderMessage();
        return;
    }

    if (data.deliveryType === "by_time" && !data.deliveryTime) {
        showMessage("Выберите время доставки");
        return;
    }

    setLoading(true);

    try {
        await createOrder(getCart(), data);
        localStorage.removeItem(STORAGE_KEY);
        restoreSelected();
        form.reset();
        toggleTimeField();
        updateCheckout();
        showMessage("Заказ успешно оформлен!");
    } catch (exception) {
        console.error(exception);
        showMessage(exception.message || "Не удалось оформить заказ");
    } finally {
        setLoading(false);
    }
}

async function initCheckout() {
    try {
        await loadDishes();
    } catch (exception) {
        console.error(exception);
        showLoadError();
        return;
    }

    restoreSelected();
    updateCheckout();

    const form = document.getElementById("checkout-form");

    form.addEventListener("submit", handleSubmit);
    form.querySelectorAll('input[name="delivery_type"]')
        .forEach((radio) => {
            radio.addEventListener("change", toggleTimeField);
        });
    document.getElementById("composition-grid")
        .addEventListener("click", handleCompositionClick);
    toggleTimeField();
}

initCheckout();
