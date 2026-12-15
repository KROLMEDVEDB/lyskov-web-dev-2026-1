const IMAGES_BASE = "https://amd.dedyn.io:15243/labs/api/images/";

const CATEGORIES = [
    { key: "soup", caption: "Суп", empty: "Блюдо не выбрано" },
    { key: "main", caption: "Главное блюдо", empty: "Блюдо не выбрано" },
    { key: "drink", caption: "Напиток", empty: "Напиток не выбран" }
];

const dishes = [
    {
        keyword: "gaspacho",
        name: "Гаспачо",
        price: 195,
        category: "soup",
        count: "350 г",
        image: "soups/gazpacho.jpg"
    },
    {
        keyword: "gribnoy",
        name: "Грибной суп-пюре",
        price: 185,
        category: "soup",
        count: "330 г",
        image: "soups/mushroom_soup.jpg"
    },
    {
        keyword: "norwegian_soup",
        name: "Норвежский суп",
        price: 270,
        category: "soup",
        count: "330 г",
        image: "soups/norwegian_soup.jpg"
    },
    {
        keyword: "ramen",
        name: "Рамен",
        price: 340,
        category: "soup",
        count: "400 г",
        image: "soups/ramen.jpg"
    },
    {
        keyword: "tomyum",
        name: "Том ям с креветками",
        price: 365,
        category: "soup",
        count: "350 г",
        image: "soups/tomyum.jpg"
    },
    {
        keyword: "chicken_soup",
        name: "Куриный суп",
        price: 210,
        category: "soup",
        count: "350 г",
        image: "soups/chicken.jpg"
    },
    {
        keyword: "lasagna",
        name: "Лазанья",
        price: 385,
        category: "main",
        count: "310 г",
        image: "main_course/lasagna.jpg"
    },
    {
        keyword: "chicken_cutlets",
        name: "Котлеты из курицы с пюре",
        price: 225,
        category: "main",
        count: "280 г",
        image: "main_course/chickencutletsandmashedpotatoes.jpg"
    },
    {
        keyword: "fish_rice",
        name: "Рыба с рисом",
        price: 350,
        category: "main",
        count: "300 г",
        image: "main_course/fishrice.jpg"
    },
    {
        keyword: "margherita",
        name: "Пицца Маргарита",
        price: 390,
        category: "main",
        count: "450 г",
        image: "main_course/pizza.jpg"
    },
    {
        keyword: "shrimp_pasta",
        name: "Паста с креветками",
        price: 410,
        category: "main",
        count: "300 г",
        image: "main_course/shrimppasta.jpg"
    },
    {
        keyword: "fried_potatoes",
        name: "Жареная картошка с грибами",
        price: 150,
        category: "main",
        count: "250 г",
        image: "main_course/friedpotatoeswithmushrooms1.jpg"
    },
    {
        keyword: "orange_juice",
        name: "Апельсиновый сок",
        price: 120,
        category: "drink",
        count: "300 мл",
        image: "beverages/orangejuice.jpg"
    },
    {
        keyword: "green_tea",
        name: "Зелёный чай",
        price: 90,
        category: "drink",
        count: "300 мл",
        image: "beverages/greentea.jpg"
    },
    {
        keyword: "cappuccino",
        name: "Капучино",
        price: 180,
        category: "drink",
        count: "300 мл",
        image: "beverages/cappuccino.jpg"
    }
];
