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

function createOrder(cart, clientData) {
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

        if (dish) {
            body[category.field] = dish.id;
        }
    });

    return fetch(ORDERS_URL + "?api_key=" + API_KEY, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    }).then((response) => {
        return response.json().then((data) => {
            if (!response.ok) {
                throw new Error(data.error || "Ошибка оформления заказа");
            }

            return data;
        });
    });
}
