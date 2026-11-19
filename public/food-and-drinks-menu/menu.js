/* ═══════════════════════════════════════════════════════
   SPIDERMAN GAME CENTER — Complete Menu Data
   Source: Official physical menu (Masaka, Kigali)
   ═══════════════════════════════════════════════════════ */

const RAW_MENU_DATA = {
    foodMenu: [
        {
            category: "Specials ",
            items: [
                { id: 101, name: "Chicken Special (Local)", price: "25,000 / 15,000", category: "food", img: "Images/chicken_special.jfif", badge: "Oven" },
                { id: 102, name: "Chicken Special (Modern)", price: "30,000 / 17,000", category: "food", img: "Images/chicken_special.jfif", badge: "Oven" },
                { id: 103, name: "Spiderman Special Chicken", price: "35,000 / 20,000", category: "food", img: "Images/spiderman_special_chicken.jfif", badge: "Oven" },
                { id: 104, name: "Beef Special", price: "30,000 / 17,000", category: "food", img: "Images/beef_special.jfif", badge: "Oven" },
                { id: 106, name: "Chicken Whole (Local)", price: "18,000 / 12,000", category: "food", img: "Images/chicken_whole.jfif", badge: "Oven" },
                { id: 107, name: "Goat Leg ", price: 20000, category: "food", img: "Images/goat_leg_oven.jfif", badge: "Oven" },
                { id: 108, name: "Goat Ribs ", price: 18000, category: "food", img: "Images/goat_ribs_oven.jfif", badge: "Oven" },
                { id: 109, name: "Goat Leg Special", price: 25000, category: "food", img: "Images/goat_leg_special.jfif", badge: "Oven" },
                { id: 110, name: "Osso Buco", price: "30,000 / 15,000", category: "food", desc: "Braised Beef Osso Buco enhanced with fresh herbs and served with house potatoes.", img: "Images/OSSO BUCO.jfif" },
                { id: 111, name: "Chairman Pork", price: 10000, category: "food", desc: "Marinated Pork. African style fried, served with Gaccumbavali and a choice accompaniment.", img: "Images/CHAIRMAN PORK.jfif" },
                { id: 112, name: "Spiderman Beef Full", price: 40000, category: "food", desc: "Marinated tomahawk steak cooked African style enhanced with lemon and caramelized onions.", img: "Images/SPIDERMAN BEEF FULL.jfif" },
                { id: 113, name: "Chicken Platter", price: 30000, category: "food", desc: "A mix chicken platter made of buffalo chicken wings, chicken thighs, chicken and chicken sausage with plantain or potatoes.", img: "Images/CHICKEN PLATTER.jfif" },
                { id: 114, name: "Ragout du Chevre", price: 15000, category: "food", desc: "Fried Goat meat served with choice of accompaniment.", img: "Images/RAGOUT DU CHEVRE.jfif" },
                { id: 115, name: "Spiderman Mix Grill", price: 60000, category: "food", desc: "House mix grill platter made of Beef, chicken, Goat, Pork and fish served with a choice of accompaniment.", img: "Images/SPIDERMAN MIX GRILL.jfif" },
                { id: 116, name: "Pork Chop", price: 10000, category: "food", desc: "Freshly prepared at Spiderman Game Center.", img: "Images/PORK CHOP.jfif" }
            ]
        },
        {
            category: "Grilled ",
            items: [
                { id: 201, name: "Spiderman Meat Lovers", price: 40000, category: "food", desc: "Premium selection of grilled meats, sausages & sides", img: "Images/meatlovers.jpg", badge: "Combo" },
                { id: 202, name: "Grilled Chicken (Modern)", price: "20,000 / 11,000", category: "food", img: "Images/grilled_chicken.jpg", badge: "Nyamachoma" },
                { id: 203, name: "Grilled Chicken (Local)", price: "18,000 / 10,000", category: "food", img: "Images/grilled_chicken.jpg", badge: "Nyamachoma" },
                { id: 205, name: "Goat Leg", price: 18000, category: "food", desc: "Served with some potato", img: "Images/grilled_goat_leg.jfif", badge: "Nyamachoma" },
                { id: 206, name: "Goat Ribs", price: 15000, category: "food", desc: "Served with some potato", img: "Images/grilled_goat_ribs.jfif", badge: "Nyamachoma" },
                { id: 207, name: "Whole Tilapia Fish", price: 20000, category: "food", img: "Images/whole_tilapia_fish.jfif", badge: "Nyamachoma" }
            ]
        },
        {
            category: "Brochettes",
            items: [
                { id: 301, name: "Fish Brochette", price: 4000, category: "food", img: "Images/brochette.jpg" },
                { id: 302, name: "Beef Brochette", price: 4000, category: "food", img: "Images/brochette.jpg" },
                { id: 303, name: "Chicken Brochette", price: 4000, category: "food", img: "Images/brochette.jpg" },
                { id: 304, name: "Zingaro Brochette", price: 3000, category: "food", img: "Images/zingaro_brochette.jpg" },
                { id: 305, name: "Liver Brochette", price: 3000, category: "food", img: "Images/brochette.jpg" },
                { id: 306, name: "Goat Brochette", price: 3000, category: "food", img: "Images/brochette.jpg" },
                { id: 307, name: "2 Min Brochette with Chips", price: 5000, category: "food", img: "Images/mini_brochette.jfif" }
            ]
        },
        {
            category: "Sizzling",
            items: [
                { id: 1101, name: "Chicken Sizzling", price: 12000, category: "food", img: "Images/Chicken Sizzling.jfif" },
                { id: 1102, name: "Beef Sizzling", price: 12000, category: "food", img: "Images/Beef Sizzling.jfif" },
                { id: 1103, name: "Mix Vegetable Sizzling", price: 8000, category: "food", img: "Images/Mix Vegetable Sizzling.jfif" },
                { id: 1104, name: "Pork Sizzling", price: 12000, category: "food", img: "Images/Pork Sizzling.jfif" }
            ]
        },
        {
            category: "Soup",
            items: [
                { id: 401, name: "Veg Soup", price: 4000, category: "kids", subcat: "Kids Menu", img: "Images/veg_soup.jfif" },
                { id: 402, name: "Chicken Soup", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/chicken_soup.jfif" },
                { id: 403, name: "Chicken Noodle Soup", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/noodles_soup.jfif" },
                { id: 404, name: "Mushroom Cream Soup", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/mushroom_cream_soup.jfif" }
            ]
        },
        {
            category: "Pizza",
            items: [
                { id: 405, name: "4 Season Pizza", price: "8,000 / 12,000", category: "kids", subcat: "Kids Menu", desc: "Mushroom, Ham, Veg & Sausage", img: "Images/pizza.jpg" },
                { id: 406, name: "Chicken Pizza", price: "8,000 / 12,000", category: "kids", subcat: "Kids Menu", desc: "Chicken, Vegetables", img: "Images/pizza.jpg" },
                { id: 407, name: "Bolognese Pizza", price: "8,000 / 10,000", category: "kids", subcat: "Kids Menu", desc: "bolognese sauce, Ham, Veg ", img: "Images/pizza.jpg" },
                { id: 408, name: "Beef Pizza", price: "10,000 / 12,000", category: "kids", subcat: "Kids Menu", desc: "Beef, Vegetables", img: "Images/pizza.jpg" },
                { id: 409, name: "Meat Lovers Pizza", price: "10,000 / 14,000", category: "kids", subcat: "Kids Menu", desc: "Beef, chicken, ham, sausage & veg", img: "Images/pizza.jpg" },
                { id: 410, name: "Peperone (Pepperoni) Pizza", price: "8,000 / 11,000", category: "kids", subcat: "Kids Menu", desc: "Sausages & Cheese", img: "Images/pizza.jpg" },
                { id: 411, name: "Hawaii Pizza", price: "8,000 / 12,000", category: "kids", subcat: "Kids Menu", desc: "Chicken, pineapple, ham, Vegetables", img: "Images/pizza.jpg" },
                { id: 412, name: "Margarita Pizza", price: "8,000 / 10,000", category: "kids", subcat: "Kids Menu", desc: "Cheese, Vegetables", img: "Images/pizza.jpg" },
                { id: 424, name: "Mexican Pizza", price: 12000, category: "kids", subcat: "Kids Menu", desc: "Made of tomato sauce, Oregano, Onion, green pepper, Minced beef, green chili.", img: "Images/MEXICAN PIZZA.jfif" }
            ]
        },
        {
            category: "Burger with Chips",
            items: [
                { id: 410, name: "Spiderman Double Burger", price: 12000, category: "kids", subcat: "Kids Menu", img: "Images/double_burger.jpg" },
                { id: 411, name: "Beef Burger", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/beef_burger.jpg" },
                { id: 412, name: "Chicken Burger", price: 8000, category: "kids", subcat: "Kids Menu", img: "Images/chicken_burger.jpg" },
                { id: 413, name: "Triple Beef Burger", price: 15000, category: "kids", subcat: "Kids Menu", img: "Images/tripple_burger.jpg" },
                { id: 423, name: "Fish Burger", price: 8000, category: "kids", subcat: "Kids Menu", img: "Images/fish_burger.jfif" }
            ]
        },
        {
            category: "Pasta",
            items: [
                { id: 414, name: "Pasta Bolognese", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/pasta.jpg" },
                { id: 415, name: "Pasta Vegetarian", price: 4000, category: "kids", subcat: "Kids Menu", img: "Images/pasta.jpg" },
                { id: 416, name: "Carbonara Pasta", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/carbonara_pasta.jfif" },
                { id: 425, name: "Pomme Napolitano", price: 10000, category: "kids", subcat: "Kids Menu", img: "Images/Pomme Napolitano.jfif" },
                { id: 426, name: "Steak and Pomme", price: 12000, category: "kids", subcat: "Kids Menu", img: "Images/Steak and Pomme.jfif" }
            ]
        },
        {
            category: "Beef Dishes",
            items: [
                { id: 1201, name: "Fillet Mignon", price: 10000, category: "food", desc: "Marinated end part of fillet pan seared with choice of accompaniment.", img: "Images/FILLET MIGNON.jfif" },
                { id: 1202, name: "Beef Mushroom Steak", price: 10000, category: "food", desc: "Marinated Beef fillet pan seared and with choice of accompaniment.", img: "Images/BEEF MUSHROOM STEAK.jfif" },
                { id: 1203, name: "Pepper Steak", price: 10000, category: "food", desc: "Beef Fillet Steak cooked in pepper sauce finished with fresh herbs.", img: "Images/PEPPER STEAK.jfif" },
                { id: 1204, name: "Beef Bourguignon", price: 10000, category: "food", desc: "Beef fillet cube cooked in Red Sauce finished with fresh herbs.", img: "Images/BEEF BOURGUIGNON.jfif" }
            ]
        },
        {
            category: "Cold Starter",
            items: [
                { id: 1301, name: "Chef Signature Salad", price: 9000, category: "food", desc: "Lettuce, tomatoes, carrots, cucumber, onions, avocado, marinated fried chicken, honey mustard dressing.", img: "Images/CHEF SIGNATURE SALAD.jfif" },
                { id: 1302, name: "Tuna and Avocado", price: 10000, category: "food", desc: "Lettuce, avocado and tuna fried fish with balsamic dressing.", img: "Images/TUNA AND AVOCADO.jfif" },
                { id: 1303, name: "Chicken and Mango Salad", price: 10000, category: "food", desc: "Chicken and mango on a bed of mix garden salad.", img: "Images/CHICKEN AND MANGO SALAD.jfif" }
            ]
        },
        {
            category: "Meat with Chips",
            items: [
                { id: 417, name: "Chicken Wings", price: 6000, category: "kids", subcat: "Kids Menu", img: "Images/chicken_wings.jfif" },
                { id: 418, name: "Chicken Lollipops", price: 7000, category: "kids", subcat: "Kids Menu", img: "Images/chicken_lolipop.jfif" },
                { id: 419, name: "Chips Liver", price: 5000, category: "kids", subcat: "Kids Menu", img: "Images/chips_liver.jfif" },
                { id: 420, name: "Meatball with Chips", price: 5000, category: "kids", subcat: "Kids Menu", img: "Images/meat_ball_with_chips.jfif" },
                { id: 421, name: "Chicken Leg", price: 10000, category: "kids", subcat: "Kids Menu", img: "Images/chicken_leg.jfif" },
                { id: 422, name: "Chicken butter garlic", price: 10000, category: "kids", subcat: "Kids Menu", img: "Images/Chicken butter garlic.jfif" }
            ]
        },
        {
            category: "Side Dishes",
            items: [
                { id: 501, name: "Chips Banana", price: 3000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/chips_banana.jfif" },
                { id: 502, name: "Chips Potato", price: 3000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/chips.jpg" },
                { id: 503, name: "Grilled Potato Plate", price: 2000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/grilled_potato_plate.jfif" },
                { id: 504, name: "Grilled Banana Plate (4 pcs)", price: "2,000 / 1,000", category: "sides-dessert", subcat: "Side Dishes", img: "Images/grilled_banana.jfif" },
                { id: 505, name: "Chicken Dry Fried", price: 6000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/chicken_dry_fries.jfif" },
                { id: 506, name: "Muzuzu Plate", price: 4000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/muzuzu_plate.jfif" },
                { id: 507, name: "Veg. Rice", price: 4000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/veg_rice.jfif" },
                { id: 508, name: "Plain Rice", price: 3000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/plain_rice.jfif" },
                { id: 509, name: "Kawunga", price: 2000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/kawunga.jfif" },
                { id: 510, name: "Cheese Potatoes", price: 5000, category: "sides-dessert", subcat: "Side Dishes", img: "Images/Cheese potatoes.jfif" }
            ]
        },
        {
            category: "Dessert",
            items: [
                { id: 601, name: "Fruit Cut", price: 6000, category: "sides-dessert", subcat: "Sides & Dessert", img: "Images/fruit_cut.jfif" },
                { id: 602, name: "Macedoine", price: 6000, category: "sides-dessert", subcat: "Sides & Dessert", img: "Images/macedoine.jfif" },
                { id: 603, name: "Ice Cream", price: 1500, category: "sides-dessert", subcat: "Sides & Dessert", img: "Images/ice_cream.jfif" },
                { id: 604, name: "Pop Corn", price: 1000, category: "sides-dessert", subcat: "Sides & Dessert", img: "Images/pop_corn.jfif" },
                { id: 605, name: "Cotton Candy", price: 1500, category: "sides-dessert", subcat: "Sides & Dessert", img: "Images/cotton_candy.jfif" }
            ]
        }
    ],
    drinkMenu: [
        {
            category: "Fresh Drinks",
            items: [
                { id: 950, name: "Milkshake", price: 5500, category: "drinks", subcat: "Fresh Drinks", desc: "Vanilla / Strawberry / Chocolate", img: "Images/milkshakes.jpg" },
                { id: 951, name: "Smoothies", price: 6000, category: "drinks", subcat: "Fresh Drinks", desc: "Mango Smoothie / Banana Berry / Coffee Paste", img: "Images/smoothie.jpg" },
                { id: 952, name: "Fresh Juice", price: 4000, category: "drinks", subcat: "Fresh Drinks", desc: "Pineapple, Passion, Tomato, Carrot, etc.", img: "Images/fresh_juice.jpg" },
                { id: 953, name: "Cocktail Juice(Mocktail)", price: 5000, category: "drinks", subcat: "Fresh Drinks", img: "Images/cocktail_juice.jpg" },
                { id: 954, name: "Mango Juice", price: 5000, category: "drinks", subcat: "Fresh Drinks", img: "Images/mango_juice.jpg" },
                { id: 955, name: "Frozen Juice", price: 5000, category: "drinks", subcat: "Fresh Drinks", desc: "Mint, Lemongrass, Ginger, Melon/Pineapple", img: "Images/frozen.jpg" },
                { id: 1007, name: "Detox Juice", price: 6000, category: "drinks", subcat: "Fresh Drinks", img: "Images/detox_juice.jfif" },
                { id: 1008, name: "Carrot Juice", price: 4000, category: "drinks", subcat: "Fresh Drinks", img: "Images/Carrot_Juice.jfif" }
            ]
        },
        {
            category: "Virgin Mojito",
            items: [
                { id: 1001, name: "Pineapple Mojito", price: 5000, category: "drinks", subcat: "Virgin Mojito", desc: "Lemon Juice, Mint, Pineapple, Sprite", img: "Images/pineapple_mojito.jpg" },
                { id: 1002, name: "Passion Mojito", price: 5000, category: "drinks", subcat: "Virgin Mojito", desc: "Lemon Juice, Mint, Passion, Sprite", img: "Images/passion_mojito.jpg" },
                { id: 1003, name: "Watermelon Mojito", price: 4000, category: "drinks", subcat: "Virgin Mojito", desc: "Lemon Juice, Mint, Melon, Sprite", img: "Images/watermelon_mojito.jpg" },
                { id: 1004, name: "Mango Mojito", price: 5000, category: "drinks", subcat: "Virgin Mojito", desc: "Lemon Juice, Mint, Mango, Sprite", img: "Images/mango_mojito.jpg" },
                { id: 1005, name: "Spiderman Mojito", price: 6000, category: "drinks", subcat: "Virgin Mojito", desc: "Signature Spidey Blend", img: "Images/spiderman_mojito.jpg" },
                { id: 1006, name: "Cotton Candy Mojito", price: 4500, category: "drinks", subcat: "Virgin Mojito", desc: "Sweet Cotton Candy & Lemon", img: "Images/cotton_candy_mojito.jpg" }
            ]
        },
        {
            category: "Hot/Cold Tea",
            items: [
                { id: 809, name: "African Tea with Sugar", price: 3500, category: "drinks", subcat: "Hot Tea", img: "Images/african_tea.jpg" },
                { id: 814, name: "African Tea with Honey", price: 4000, category: "drinks", subcat: "Hot Tea", img: "Images/african_tea.jpg" },
                { id: 805, name: "Spice Tea", price: 4000, category: "drinks", subcat: "Hot Tea", img: "Images/spice_tea.jpg" },
                { id: 810, name: "Hot Chocolate", price: 4000, category: "drinks", subcat: "Hot Tea", img: "Images/hot_chocolate.jpg" },
                { id: 815, name: "Hot / Cold Milk", price: 3000, category: "drinks", subcat: "Hot Tea", img: "Images/hot_milk.jfif" },
                { id: 803, name: "Ginger Tea", price: 3500, category: "drinks", subcat: "Hot Tea", img: "Images/ginger_tea.jpg" },
                { id: 801, name: "Lemon Tea", price: 3500, category: "drinks", subcat: "Hot Tea", img: "Images/lemon_tea.jfif" },
                { id: 802, name: "Black Tea", price: 3000, category: "drinks", subcat: "Hot Tea", img: "Images/black_tea.jpg" },
                { id: 804, name: "Green Tea", price: 3000, category: "drinks", subcat: "Hot Tea", img: "Images/green_tea.jpg" },
                { id: 806, name: "Mint Tea", price: 3000, category: "drinks", subcat: "Hot Tea", img: "Images/green_tea.jpg" },
                { id: 807, name: "Sugarcane Tea", price: 3500, category: "drinks", subcat: "Hot Tea", img: "Images/sugarcane_tea.jfif" },
                { id: 808, name: "Russian Tea", price: 3500, category: "drinks", subcat: "Hot Tea", img: "Images/black_tea.jpg" },
                { id: 811, name: "Hibiscus Tea", price: 3000, category: "drinks", subcat: "Hot Tea", img: "Images/hibiscus_tea.jfif" },
                { id: 812, name: "Cloves Tea", price: 4000, category: "drinks", subcat: "Hot Tea", img: "Images/cloves_tea.jfif" },
                { id: 813, name: "Cinnamon Tea", price: 3000, category: "drinks", subcat: "Hot Tea", img: "Images/Cinnamon_Tea.jfif" }
            ]
        },
        {
            category: "Coffee (Hot)",
            items: [
                { id: 901, name: "Espresso Double", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/espresso_double.jfif" },
                { id: 902, name: "Cappuccino", price: 3500, category: "drinks", subcat: "Coffee", img: "Images/cappuccino.jfif" },
                { id: 904, name: "Cafe Mocha", price: 4000, category: "drinks", subcat: "Coffee", img: "Images/cafe_mocha.jfif" },
                { id: 905, name: "Espresso Macchiato", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/espresso_macchiato.jfif" },
                { id: 906, name: "Latte Macchiato", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/Latte_Macchiato.jfif" },
                { id: 907, name: "Long Black", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/long_black.jfif" },
                { id: 908, name: "Black Coffee", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/black_coffee.jfif" },
                { id: 909, name: "Americano", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/americano.jfif" },
                { id: 910, name: "African Coffee", price: 3500, category: "drinks", subcat: "Coffee", img: "Images/african_coffee.jfif" },
                { id: 911, name: "Espresso Tonic", price: 4000, category: "drinks", subcat: "Coffee", img: "Images/Espresso_Tonic.jfif" },
                { id: 903, name: "Cafe Latte", price: 3000, category: "drinks", subcat: "Coffee", img: "Images/cafe_latte.jfif" }
            ]
        },
        {
            category: "Cold Coffee",
            items: [
                { id: 920, name: "Frappuccino", price: 4500, category: "drinks", subcat: "Cold Coffee", desc: "Ice, espresso, ice cream/mocha/vanilla + syrup", img: "Images/frappucino.jpg" },
                { id: 921, name: "Iced Coffee Mocha", price: 4000, category: "drinks", subcat: "Cold Coffee", img: "Images/iced_latte.jpg" },
                { id: 922, name: "Iced Coffee Cappuccino", price: 4000, category: "drinks", subcat: "Cold Coffee", img: "Images/iced_cappucino.jpg" },
                { id: 923, name: "Iced Coffee Americano", price: 3000, category: "drinks", subcat: "Cold Coffee", img: "Images/iced_americano.jpg" },
                { id: 924, name: "Iced Coffee Latte", price: 4000, category: "drinks", subcat: "Cold Coffee", img: "Images/iced_latte.jpg" }
            ]
        },
        {
            category: "Soft Drinks",
            items: [
                { id: 701, name: "Water (Small)", price: 1500, category: "drinks", subcat: "Soft Drinks", img: "Images/water.jpg" },
                { id: 702, name: "Fanta (Small)", price: 1500, category: "drinks", subcat: "Soft Drinks", img: "Images/fanta.jpg" },
                { id: 703, name: "Panache", price: 2000, category: "drinks", subcat: "Soft Drinks", img: "Images/panache.jpg" },
                { id: 704, name: "Redbull", price: 4000, category: "drinks", subcat: "Soft Drinks", img: "Images/redbull.jpg" },
                { id: 705, name: "Bavaria Non Alc", price: 4000, category: "drinks", subcat: "Soft Drinks", img: "Images/Bavaria.jpg" }
            ]
        }
    ]
};

// Programmatic conversion to match the flat structure expected by script.js
const DEFAULT_MENU_DATA = [];

const getIcon = (name) => {
  const n = name.toLowerCase();
  if (n.includes("water") || n.includes("fanta") || n.includes("panache") || n.includes("juice") || n.includes("smoothie") || n.includes("milkshake")) return "🥤";
  if (n.includes("redbull")) return "⚡";
  if (n.includes("bavaria")) return "🍺";
  if (n.includes("tea")) {
    if (n.includes("iced")) return "🧊";
    return "☕";
  }
  if (n.includes("coffee") || n.includes("espresso") || n.includes("cappuccino") || n.includes("latte") || n.includes("mocha") || n.includes("americano")) {
    if (n.includes("iced") || n.includes("frappuccino")) return "🧊";
    return "☕";
  }
  if (n.includes("mojito")) {
    if (n.includes("spiderman")) return "🕷️";
    if (n.includes("cotton")) return "🍬";
    return "🍹";
  }
  if (n.includes("chicken")) {
    if (n.includes("spiderman")) return "🕷️";
    return "🍗";
  }
  if (n.includes("goat") || n.includes("beef") || n.includes("meat") || n.includes("mignon") || n.includes("steak") || n.includes("bourguignon") || n.includes("osso buco") || n.includes("pork") || n.includes("brochette")) return "🥩";
  if (n.includes("fish") || n.includes("tilapia")) return "🐟";
  if (n.includes("burger")) return "🍔";
  if (n.includes("pasta") || n.includes("napolitano")) return "🍝";
  if (n.includes("pizza")) return "🍕";
  if (n.includes("soup")) {
    if (n.includes("mushroom")) return "🍄";
    return "🍲";
  }
  if (n.includes("chips") || n.includes("potato")) {
    if (n.includes("grilled")) return "🥔";
    return "🍟";
  }
  if (n.includes("banana")) return "🍌";
  if (n.includes("ice cream")) return "🍦";
  if (n.includes("pop corn")) return "🍿";
  if (n.includes("cotton candy")) return "🍬";
  return "🍽️";
};

const processList = (list, type) => {
  list.forEach(group => {
    const subcatName = group.category.trim();
    group.items.forEach(item => {
      // Map category keys to app categories: drinks, food, pizza, kids, sides
      let appCategory = "food";
      if (type === "drinks") {
        appCategory = "drinks";
      } else {
        const cat = item.category ? item.category.trim() : "food";
        if (cat === "kids") {
          appCategory = "kids";
        } else if (cat === "sides-dessert") {
          appCategory = "sides";
        } else if (item.name.toLowerCase().includes("pizza")) {
          appCategory = "pizza";
        } else {
          appCategory = "food";
        }
      }

      DEFAULT_MENU_DATA.push({
        id: item.id,
        name: item.name.trim(),
        price: item.price,
        category: appCategory,
        subcategory: subcatName,
        img: item.img || null,
        desc: item.desc || null,
        badge: item.badge || null,
        icon: getIcon(item.name, appCategory)
      });
    });
  });
};

processList(RAW_MENU_DATA.foodMenu, "food");
processList(RAW_MENU_DATA.drinkMenu, "drinks");

// Category display config
const CATEGORIES = [
  { key: "all", label: "All Menu", icon: "🍽️" },
  { key: "drinks", label: "Drinks", icon: "🥤" },
  { key: "food", label: "Food", icon: "🍗" },
  { key: "pizza", label: "Pizza", icon: "🍕" },
  { key: "kids", label: "Kids Menu", icon: "👶" },
  { key: "sides", label: "Sides & Dessert", icon: "🍟" },
];

// Gradient backgrounds for items without images
const FALLBACK_GRADIENTS = {
  drinks: "linear-gradient(135deg, #1a1035 0%, #0f172a 50%, #1e1b4b 100%)",
  food: "linear-gradient(135deg, #1a0a0a 0%, #0f172a 50%, #2d1010 100%)",
  pizza: "linear-gradient(135deg, #1a1005 0%, #0f172a 50%, #2d1f0a 100%)",
  kids: "linear-gradient(135deg, #0a1a1a 0%, #0f172a 50%, #0a2d2d 100%)",
  sides: "linear-gradient(135deg, #1a1510 0%, #0f172a 50%, #2d2510 100%)",
};

// expose for external consumers (unified menu)
if (typeof window !== 'undefined') {
    window.FOOD_MENU = DEFAULT_MENU_DATA;
    window.FOOD_CATEGORIES = CATEGORIES;
    window.FOOD_FALLBACK_GRADIENTS = FALLBACK_GRADIENTS;
}
