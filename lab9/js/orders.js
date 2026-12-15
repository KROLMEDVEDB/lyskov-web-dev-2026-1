let orders = [];

function getOrderDishes(order) {
    return CATEGORIES
        .map((category) => {
            const id = order[category.field];

            return id ? findDishById(id) : null;
        })
        .filter((dish) => dish);
}

function getOrderTotal(order) {
    return getOrderDishes(order)
        .reduce((sum, dish) => sum + dish.price, 0);
}

function formatDate(value) {
    const date = new Date(value);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return day + "." + month + "." + year + " " + hours + ":" + minutes;
}

function getDeliveryText(order) {
    if (order.delivery_type === "by_time" && order.delivery_time) {
        return "Ко времени: " + order.delivery_time;
    }

    return "Как можно скорее (с 7:00 до 23:00)";
}

function createOrderItem(order, index) {
    const item = document.createElement("article");
    const header = document.createElement("div");
    const number = document.createElement("span");
    const date = document.createElement("span");
    const dishesList = document.createElement("p");
    const info = document.createElement("p");
    const total = document.createElement("p");
    const actions = document.createElement("div");

    item.className = "order-item";
    item.dataset.id = order.id;
    header.className = "order-item-header";
    number.className = "order-item-number";
    number.textContent = "Заказ №" + (index + 1);
    date.className = "order-item-date";
    date.textContent = formatDate(order.created_at);
    dishesList.className = "order-item-dishes";
    dishesList.textContent = getOrderDishes(order)
        .map((dish) => dish.name)
        .join(", ");
    info.className = "order-item-info";
    info.textContent = getDeliveryText(order);
    total.className = "order-item-total";
    total.textContent = "Стоимость: " + formatPrice(getOrderTotal(order));
    actions.className = "order-item-actions";

    [
        { action: "details", text: "Подробнее" },
        { action: "edit", text: "Редактирование" },
        { action: "delete", text: "Удаление" }
    ].forEach((config) => {
        const button = document.createElement("button");

        button.className = "order-action";
        button.type = "button";
        button.dataset.action = config.action;
        button.textContent = config.text;
        actions.append(button);
    });

    header.append(number, date);
    item.append(header, dishesList, info, total, actions);

    return item;
}

function renderOrders() {
    const container = document.getElementById("orders-list");
    const empty = document.getElementById("orders-empty");

    container.innerHTML = "";
    orders.forEach((order, index) => {
        container.append(createOrderItem(order, index));
    });
    empty.hidden = orders.length > 0;
}

function sortOrders() {
    orders.sort((first, second) => {
        return new Date(second.created_at) - new Date(first.created_at);
    });
}

async function loadOrders() {
    const data = await getOrders();

    orders = Array.isArray(data) ? data : [];
    sortOrders();
    renderOrders();
}
