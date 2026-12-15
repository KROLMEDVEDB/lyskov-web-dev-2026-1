function formatPrice(value) {
    return value + " ₽";
}

function removeMessage() {
    const oldMessage = document.querySelector(".message");

    if (oldMessage) {
        oldMessage.remove();
    }
}

function showMessage(text, buttonText) {
    removeMessage();

    const message = document.createElement("div");
    const textElement = document.createElement("p");
    const button = document.createElement("button");

    message.className = "message";
    textElement.className = "message-text";
    textElement.textContent = text;
    button.className = "message-button";
    button.type = "button";
    button.textContent = buttonText || "Окей";
    button.addEventListener("click", removeMessage);

    message.append(textElement, button);
    document.body.append(message);
}

function showLoadError() {
    const main = document.querySelector(".main-content");
    const error = document.createElement("p");

    error.className = "load-error";
    error.textContent = "Не удалось загрузить меню. Проверьте подключение к "
        + "интернету и обновите страницу.";
    main.prepend(error);
}
