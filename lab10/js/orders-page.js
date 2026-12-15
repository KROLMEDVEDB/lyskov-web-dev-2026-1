async function initOrdersPage() {
    try {
        await loadDishes();
        await loadOrders();
    } catch (exception) {
        console.error(exception);
        showMessage(exception.message || "Не удалось загрузить заказы");
        return;
    }

    document.getElementById("orders-list")
        .addEventListener("click", handleOrdersClick);
}

initOrdersPage();
