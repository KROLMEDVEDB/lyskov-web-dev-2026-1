const CATEGORIES = [
    {
        key: "soup",
        caption: "Суп",
        empty: "Блюдо не выбрано",
        field: "soup_id",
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
        field: "main_course_id",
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
        field: "salad_id",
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
        field: "drink_id",
        filters: [
            { kind: "cold", caption: "Холодный" },
            { kind: "hot", caption: "Горячий" }
        ]
    },
    {
        key: "dessert",
        caption: "Десерт",
        empty: "Блюдо не выбрано",
        field: "dessert_id",
        filters: [
            { kind: "small", caption: "Маленькая порция" },
            { kind: "medium", caption: "Средняя порция" },
            { kind: "large", caption: "Большая порция" }
        ]
    }
];

let dishes = [];
