function closeModal() {
    const overlay = document.querySelector(".modal-overlay");

    if (overlay) {
        overlay.remove();
    }
}

function createModalButton(text, className, handler) {
    const button = document.createElement("button");

    button.className = "modal-button " + className;
    button.type = "button";
    button.textContent = text;

    if (handler) {
        button.addEventListener("click", handler);
    }

    return button;
}

function createModal(title, body, buttons) {
    closeModal();

    const overlay = document.createElement("div");
    const modal = document.createElement("div");
    const header = document.createElement("div");
    const heading = document.createElement("h3");
    const close = document.createElement("button");
    const footer = document.createElement("div");

    overlay.className = "modal-overlay";
    modal.className = "modal";
    header.className = "modal-header";
    heading.className = "modal-title";
    heading.textContent = title;
    close.className = "modal-close";
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Закрыть");
    close.addEventListener("click", closeModal);
    footer.className = "modal-footer";

    buttons.forEach((button) => {
        footer.append(button);
    });
    header.append(heading, close);
    modal.append(header, body, footer);
    overlay.append(modal);
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });
    document.body.append(overlay);
}

function createRow(label, value) {
    const row = document.createElement("p");
    const name = document.createElement("span");
    const text = document.createElement("span");

    row.className = "modal-row";
    name.className = "modal-row-label";
    name.textContent = label;
    text.className = "modal-row-value";
    text.textContent = value;
    row.append(name, text);

    return row;
}

function createField(labelText, input) {
    const row = document.createElement("div");
    const label = document.createElement("label");

    row.className = "modal-field";
    label.className = "modal-field-label";
    label.textContent = labelText;
    label.setAttribute("for", input.id);
    row.append(label, input);

    return row;
}

function createInput(type, id, value) {
    const input = document.createElement("input");

    input.className = "form-control";
    input.type = type;
    input.id = id;
    input.value = value || "";

    return input;
}

function showDetails(order) {
    const body = document.createElement("div");

    body.className = "modal-body";
    body.append(
        createRow("Имя", order.full_name),
        createRow("Email", order.email),
        createRow("Телефон", order.phone),
        createRow("Адрес", order.delivery_address),
        createRow("Доставка", getDeliveryText(order)),
        createRow("Состав", getOrderDishes(order)
            .map((dish) => dish.name)
            .join(", ")),
        createRow("Стоимость", formatPrice(getOrderTotal(order))),
        createRow("Комментарий", order.comment || "—"),
        createRow("Создан", formatDate(order.created_at))
    );

    createModal("Заказ №" + order.id, body, [
        createModalButton("Ок", "modal-button-primary", closeModal)
    ]);
}

function createTypeSelect(value) {
    const select = document.createElement("select");
    const now = document.createElement("option");
    const byTime = document.createElement("option");

    select.className = "form-control";
    select.id = "edit-type";
    now.value = "now";
    now.textContent = "Как можно скорее";
    byTime.value = "by_time";
    byTime.textContent = "Ко времени";
    select.append(now, byTime);
    select.value = value;

    return select;
}

async function saveOrder(id, changes) {
    try {
        await updateOrder(id, changes);
        closeModal();
        await loadOrders();
        showMessage("Заказ успешно изменён");
    } catch (exception) {
        console.error(exception);
        showMessage(exception.message || "Не удалось изменить заказ");
    }
}

async function removeOrder(id) {
    try {
        await deleteOrder(id);
        closeModal();
        await loadOrders();
        showMessage("Заказ успешно удалён");
    } catch (exception) {
        console.error(exception);
        showMessage(exception.message || "Не удалось удалить заказ");
    }
}

function showEdit(order) {
    const body = document.createElement("div");
    const name = createInput("text", "edit-name", order.full_name);
    const email = createInput("email", "edit-email", order.email);
    const phone = createInput("tel", "edit-phone", order.phone);
    const address = createInput("text", "edit-address",
        order.delivery_address);
    const time = createInput("time", "edit-time", order.delivery_time);
    const comment = document.createElement("textarea");
    const type = createTypeSelect(order.delivery_type);

    body.className = "modal-body";
    time.min = "07:00";
    time.max = "23:00";
    time.step = "300";
    comment.className = "form-control form-textarea";
    comment.id = "edit-comment";
    comment.rows = 3;
    comment.value = order.comment || "";
    body.append(
        createField("Имя", name),
        createField("Email", email),
        createField("Телефон", phone),
        createField("Адрес", address),
        createField("Тип доставки", type),
        createField("Время доставки", time),
        createField("Комментарий", comment)
    );

    createModal("Редактирование заказа №" + order.id, body, [
        createModalButton("Сохранить", "modal-button-primary", () => {
            saveOrder(order.id, {
                full_name: name.value.trim(),
                email: email.value.trim(),
                phone: phone.value.trim(),
                delivery_address: address.value.trim(),
                delivery_type: type.value,
                delivery_time: type.value === "by_time" ? time.value : null,
                comment: comment.value.trim()
            });
        }),
        createModalButton("Отмена", "modal-button-secondary", closeModal)
    ]);
}

function showDelete(order) {
    const body = document.createElement("div");
    const text = document.createElement("p");

    body.className = "modal-body";
    text.textContent = "Вы действительно хотите удалить заказ №"
        + order.id + "?";
    body.append(text);

    createModal("Удаление заказа", body, [
        createModalButton("Да", "modal-button-primary", () => {
            removeOrder(order.id);
        }),
        createModalButton("Отмена", "modal-button-secondary", closeModal)
    ]);
}

function handleOrdersClick(event) {
    const button = event.target.closest(".order-action");

    if (!button) {
        return;
    }

    const item = button.closest(".order-item");
    const order = orders.find((entry) => {
        return String(entry.id) === item.dataset.id;
    });

    if (!order) {
        return;
    }

    if (button.dataset.action === "details") {
        showDetails(order);
    } else if (button.dataset.action === "edit") {
        showEdit(order);
    } else {
        showDelete(order);
    }
}
