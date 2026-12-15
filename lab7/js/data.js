const DISHES_URL = "https://amd.dedyn.io:15243/labs/api/dishes";
const IMAGES_BASE = "https://amd.dedyn.io:15243/labs/api/images/";

const CATEGORIES = [
    {
        key: "soup",
        caption: "Суп",
        empty: "Блюдо не выбрано",
        filters: [
            { kind: "fish", caption: "Рыбный" },
            { kind: "meat", caption: "Мясной" },
            { kind: "veg", caption: "Вегетарианский" }
        ]
    },
    {
        key: "main",
        caption: "Главное блюдо",
        empty: "Блюдо не выбрано",
        filters: [
            { kind: "fish", caption: "Рыбное" },
            { kind: "meat", caption: "Мясное" },
            { kind: "veg", caption: "Вегетарианское" }
        ]
    },
    {
        key: "salad",
        caption: "Салат или стартер",
        empty: "Блюдо не выбрано",
        filters: [
            { kind: "fish", caption: "Рыбный" },
            { kind: "meat", caption: "Мясной" },
            { kind: "veg", caption: "Вегетарианский" }
        ]
    },
    {
        key: "drink",
        caption: "Напиток",
        empty: "Напиток не выбран",
        filters: [
            { kind: "cold", caption: "Холодный" },
            { kind: "hot", caption: "Горячий" }
        ]
    },
    {
        key: "dessert",
        caption: "Десерт",
        empty: "Блюдо не выбрано",
        filters: [
            { kind: "small", caption: "Маленькая порция" },
            { kind: "medium", caption: "Средняя порция" },
            { kind: "large", caption: "Большая порция" }
        ]
    }
];

let dishes = [];

async function loadDishes() {
    const response = await fetch(DISHES_URL);

    if (!response.ok) {
        throw new Error("Не удалось загрузить меню: " + response.status);
    }

    const data = await response.json();

    dishes = data.map((dish) => ({
        id: dish.id,
        keyword: dish.keyword,
        name: dish.name,
        price: dish.price,
        category: dish.category,
        kind: dish.kind,
        count: dish.count,
        image: dish.image
    }));

    return dishes;
}

function getDishImage(dish) {
    if (/^https?:\/\//.test(dish.image)) {
        return dish.image;
    }

    return IMAGES_BASE + dish.image;
}
