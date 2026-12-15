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

const dishes = [
    {
        keyword: "gaspacho",
        name: "Гаспачо",
        price: 195,
        category: "soup",
        kind: "veg",
        count: "350 г",
        image: "soups/gazpacho.jpg"
    },
    {
        keyword: "mushroom_soup",
        name: "Грибной суп-пюре",
        price: 185,
        category: "soup",
        kind: "veg",
        count: "330 г",
        image: "soups/mushroom_soup.jpg"
    },
    {
        keyword: "norwegian_soup",
        name: "Норвежский суп",
        price: 270,
        category: "soup",
        kind: "fish",
        count: "330 г",
        image: "soups/norwegian_soup.jpg"
    },
    {
        keyword: "ramen",
        name: "Рамен",
        price: 340,
        category: "soup",
        kind: "meat",
        count: "400 г",
        image: "soups/ramen.jpg"
    },
    {
        keyword: "tomyum",
        name: "Том ям с креветками",
        price: 365,
        category: "soup",
        kind: "fish",
        count: "350 г",
        image: "soups/tomyum.jpg"
    },
    {
        keyword: "chicken_soup",
        name: "Куриный суп",
        price: 210,
        category: "soup",
        kind: "meat",
        count: "350 г",
        image: "soups/chicken.jpg"
    },
    {
        keyword: "fried_potatoes",
        name: "Жареная картошка с грибами",
        price: 150,
        category: "main",
        kind: "veg",
        count: "250 г",
        image: "main_course/friedpotatoeswithmushrooms1.jpg"
    },
    {
        keyword: "lasagna",
        name: "Лазанья",
        price: 385,
        category: "main",
        kind: "meat",
        count: "310 г",
        image: "main_course/lasagna.jpg"
    },
    {
        keyword: "chicken_cutlets",
        name: "Котлеты из курицы с пюре",
        price: 225,
        category: "main",
        kind: "meat",
        count: "280 г",
        image: "main_course/chickencutletsandmashedpotatoes.jpg"
    },
    {
        keyword: "fish_rice",
        name: "Рыба с рисом",
        price: 350,
        category: "main",
        kind: "fish",
        count: "300 г",
        image: "main_course/fishrice.jpg"
    },
    {
        keyword: "margherita",
        name: "Пицца Маргарита",
        price: 390,
        category: "main",
        kind: "veg",
        count: "450 г",
        image: "main_course/pizza.jpg"
    },
    {
        keyword: "shrimp_pasta",
        name: "Паста с креветками",
        price: 410,
        category: "main",
        kind: "fish",
        count: "300 г",
        image: "main_course/shrimppasta.jpg"
    },
    {
        keyword: "caesar",
        name: "Салат Цезарь с курицей",
        price: 240,
        category: "salad",
        kind: "meat",
        count: "180 г",
        image: "salads_starters/caesar.jpg"
    },
    {
        keyword: "caprese",
        name: "Салат Капрезе",
        price: 260,
        category: "salad",
        kind: "veg",
        count: "200 г",
        image: "salads_starters/caprese.jpg"
    },
    {
        keyword: "tuna_salad",
        name: "Салат с тунцом",
        price: 290,
        category: "salad",
        kind: "fish",
        count: "180 г",
        image: "salads_starters/tunasalad.jpg"
    },
    {
        keyword: "egg_salad",
        name: "Салат с яйцом",
        price: 190,
        category: "salad",
        kind: "veg",
        count: "170 г",
        image: "salads_starters/saladwithegg.jpg"
    },
    {
        keyword: "fries",
        name: "Картофель фри",
        price: 140,
        category: "salad",
        kind: "veg",
        count: "150 г",
        image: "salads_starters/frenchfries1.jpg"
    },
    {
        keyword: "rustic_potatoes",
        name: "Картофель по-деревенски",
        price: 150,
        category: "salad",
        kind: "veg",
        count: "180 г",
        image: "salads_starters/frenchfries2.jpg"
    },
    {
        keyword: "orange_juice",
        name: "Апельсиновый сок",
        price: 120,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "beverages/orangejuice.jpg"
    },
    {
        keyword: "apple_juice",
        name: "Яблочный сок",
        price: 90,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "beverages/applejuice.jpg"
    },
    {
        keyword: "carrot_juice",
        name: "Морковный сок",
        price: 110,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "beverages/carrotjuice.jpg"
    },
    {
        keyword: "green_tea",
        name: "Зелёный чай",
        price: 90,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "beverages/greentea.jpg"
    },
    {
        keyword: "black_tea",
        name: "Чёрный чай",
        price: 80,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "beverages/tea.jpg"
    },
    {
        keyword: "cappuccino",
        name: "Капучино",
        price: 180,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "beverages/cappuccino.jpg"
    },
    {
        keyword: "baklava",
        name: "Пахлава",
        price: 120,
        category: "dessert",
        kind: "small",
        count: "80 г",
        image: "desserts/baklava.jpg"
    },
    {
        keyword: "donuts",
        name: "Пончики",
        price: 100,
        category: "dessert",
        kind: "small",
        count: "90 г",
        image: "desserts/donuts.jpg"
    },
    {
        keyword: "glazed_donuts",
        name: "Пончики в глазури",
        price: 110,
        category: "dessert",
        kind: "small",
        count: "100 г",
        image: "desserts/donuts2.jpg"
    },
    {
        keyword: "chocolate_cake",
        name: "Шоколадный торт",
        price: 160,
        category: "dessert",
        kind: "medium",
        count: "120 г",
        image: "desserts/chocolatecake.jpg"
    },
    {
        keyword: "cheesecake",
        name: "Чизкейк",
        price: 170,
        category: "dessert",
        kind: "medium",
        count: "110 г",
        image: "desserts/checheesecake.jpg"
    },
    {
        keyword: "choco_cheesecake",
        name: "Шоколадный чизкейк",
        price: 190,
        category: "dessert",
        kind: "large",
        count: "150 г",
        image: "desserts/chocolatecheesecake.jpg"
    }
];
