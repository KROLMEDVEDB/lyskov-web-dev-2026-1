async function start() {
    const main = document.querySelector(".main-content");
    const error = document.createElement("p");

    error.className = "load-error";

    try {
        await loadDishes();
        renderSections();
        initFilters();
        initOrder();
    } catch (exception) {
        error.textContent = "Не удалось загрузить меню. "
            + "Проверьте подключение к интернету и обновите страницу.";
        main.prepend(error);
        console.error(exception);
    }
}

start();
