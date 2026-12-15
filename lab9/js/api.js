async function loadDishes() {
    const response = await fetch(DISHES_URL);

    if (!response.ok) {
        throw new Error("Ошибка загрузки меню: " + response.status);
    }

    const data = await response.json();

    dishes = data.map((dish) => {
        return {
            id: dish.id,
            keyword: dish.keyword,
            name: dish.name,
            price: dish.price,
            category: dish.category,
            kind: dish.kind,
            count: dish.count,
            image: dish.image
        };
    });

    return dishes;
}

function findDishByKeyword(keyword) {
    return dishes.find((dish) => dish.keyword === keyword) || null;
}

function findDishById(id) {
    return dishes.find((dish) => dish.id === Number(id)) || null;
}

function getDishImage(dish) {
    if (dish.image.startsWith("http")) {
        return dish.image;
    }

    return IMAGES_BASE + dish.image;
}

function getCategoryConfig(category) {
    return CATEGORIES.find((item) => item.key === category);
}

function buildOrderBody(cart, clientData) {
    const body = {
        full_name: clientData.fullName,
        email: clientData.email,
        subscribe: clientData.subscribe ? 1 : 0,
        phone: clientData.phone,
        delivery_address: clientData.address,
        delivery_type: clientData.deliveryType,
        comment: clientData.comment
    };

    if (clientData.deliveryType === "by_time") {
        body.delivery_time = clientData.deliveryTime;
    }

    CATEGORIES.forEach((category) => {
        const dish = cart[category.key];

        if (dish && category.key !== "dessert") {
            body[category.field] = dish.id;
        }

        if (dish && category.key === "dessert") {
            body.dessert_id = dish.id;
        }
    });

    return body;
}

async function readJson(response) {
    let data = null;

    try {
        data = await response.json();
    } catch (exception) {
        data = null;
    }

    if (!response.ok) {
        const text = data && data.error
            ? data.error
            : "Ошибка запроса: " + response.status;

        throw new Error(text);
    }

    return data;
}

function createOrder(cart, clientData) {
    return fetch(ORDERS_URL + "?api_key=" + API_KEY, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(buildOrderBody(cart, clientData))
    }).then(readJson);
}

function getOrders() {
    return fetch(ORDERS_URL + "?api_key=" + API_KEY).then(readJson);
}

function getOrder(id) {
    return fetch(ORDERS_URL + "/" + id + "?api_key=" + API_KEY)
        .then(readJson);
}

function updateOrder(id, changes) {
    return fetch(ORDERS_URL + "/" + id + "?api_key=" + API_KEY, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(changes)
    }).then(readJson);
}

function deleteOrder(id) {
    return fetch(ORDERS_URL + "/" + id + "?api_key=" + API_KEY, {
        method: "DELETE"
    }).then(readJson);
}
