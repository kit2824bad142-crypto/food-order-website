import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Restaurant from '@/models/Restaurant';

export async function GET() {
    await dbConnect();

    try {
        // Delete existing data to allow re-seeding
        await Restaurant.deleteMany({});

        const menuGenerators = {
            italian: [
                { name: "Margherita Pizza", price: 399, category: "Pizza", description: "Classic tomato sauce, fresh mozzarella, and basil." },
                { name: "Pepperoni Feast", price: 549, category: "Pizza", description: "Double pepperoni with extra mozzarella cheese." },
                { name: "Quattro Formaggi", price: 599, category: "Pizza", description: "Mozzarella, gorgonzola, parmesan, and fontina." },
                { name: "Truffle Mushroom Pizza", price: 649, category: "Pizza", description: "Wild mushrooms with creamy truffle oil base." },
                { name: "Spaghetti Carbonara", price: 449, category: "Pasta", description: "Creamy sauce with pancetta and parmesan." },
                { name: "Penne Arrabbiata", price: 399, category: "Pasta", description: "Spicy tomato sauce with garlic and chili." },
                { name: "Fettuccine Alfredo", price: 479, category: "Pasta", description: "Rich buttery parmesan cream sauce." },
                { name: "Lasagna Bolognese", price: 529, category: "Pasta", description: "Layers of pasta with meat sauce and béchamel." },
                { name: "Bruschetta Classic", price: 249, category: "Starters", description: "Toasted bread with tomato, garlic and basil." },
                { name: "Calamari Fritti", price: 349, category: "Starters", description: "Crispy fried squid with marinara sauce." },
                { name: "Caprese Salad", price: 299, category: "Salads", description: "Fresh mozzarella, tomatoes, and balsamic glaze." },
                { name: "Tiramisu", price: 299, category: "Desserts", description: "Traditional coffee-flavored Italian dessert." },
                { name: "Panna Cotta", price: 249, category: "Desserts", description: "Silky vanilla cream with berry compote." },
                { name: "Garlic Bread with Cheese", price: 199, category: "Sides", description: "Baked bread with garlic butter and herbs." },
                { name: "Minestrone Soup", price: 229, category: "Soups", description: "Traditional Italian vegetable soup." }
            ],
            indian: [
                { name: "Butter Chicken", price: 450, category: "Main Course", description: "Tender chicken in creamy tomato gravy." },
                { name: "Paneer Tikka Masala", price: 380, category: "Main Course", description: "Grilled paneer in a spiced tikka gravy." },
                { name: "Dal Makhani", price: 320, category: "Main Course", description: "Slow-cooked black lentils with cream and butter." },
                { name: "Hyderabadi Chicken Biryani", price: 420, category: "Rice", description: "Fragrant basmati rice with spiced chicken." },
                { name: "Vegetable Pulao", price: 280, category: "Rice", description: "Mildly spiced rice with mixed vegetables." },
                { name: "Tandoori Chicken Full", price: 599, category: "Tandoor", description: "Whole chicken marinated in yogurt and spices." },
                { name: "Chicken Seekh Kebab", price: 350, category: "Tandoor", description: "Minced chicken skewers cooked in clay oven." },
                { name: "Hara Bhara Kebab", price: 290, category: "Tandoor", description: "Spinach and pea patties with Indian spices." },
                { name: "Garlic Naan", price: 60, category: "Breads", description: "Leavened flatbread with garlic and butter." },
                { name: "Butter Rotis (Set of 2)", price: 80, category: "Breads", description: "Whole wheat breads with butter." },
                { name: "Gulab Jamun (2 pcs)", price: 120, category: "Desserts", description: "Deep-fried milk solids in sugar syrup." },
                { name: "Ras Malai (2 pcs)", price: 150, category: "Desserts", description: "Soft paneer discs in saffron milk." },
                { name: "Mango Lassi", price: 110, category: "Beverages", description: "Traditional yogurt-based mango drink." },
                { name: "Masala Chai", price: 40, category: "Beverages", description: "Aromatic spiced Indian tea." },
                { name: "Samosa (2 pcs)", price: 60, category: "Starters", description: "Crispy pastry filled with spiced potatoes." }
            ],
            chinese: [
                { name: "Veg Manchurian", price: 280, category: "Starters", description: "Vegetable balls in spicy soy-based gravy." },
                { name: "Chili Chicken Dry", price: 350, category: "Starters", description: "Crispy chicken tossed with bell peppers and onions." },
                { name: "Spring Rolls", price: 220, category: "Starters", description: "Crispy rolls filled with sautéed vegetables." },
                { name: "Schezwan Fried Rice", price: 310, category: "Rice & Noodles", description: "Spicy rice with Schezwan sauce and veggies." },
                { name: "Hakka Noodles", price: 290, category: "Rice & Noodles", description: "Stir-fried noodles with crisp vegetables." },
                { name: "Honey Chili Potato", price: 250, category: "Starters", description: "Crispy fries tossed in sweet and spicy sauce." },
                { name: "Dim Sums Veg (6 pcs)", price: 280, category: "Dim Sums", description: "Steamed vegetable dumplings." },
                { name: "Chicken Momos (6 pcs)", price: 320, category: "Dim Sums", description: "Steamed chicken dumplings." },
                { name: "Kung Pao Chicken", price: 420, category: "Main Course", description: "Stir-fried chicken with peanuts and chilies." },
                { name: "Veg Ball in Garlic Sauce", price: 360, category: "Main Course", description: "Veg balls in a rich garlic soy sauce." },
                { name: "Hot & Sour Soup", price: 180, category: "Soups", description: "Spicy and tangy soup with mushrooms." },
                { name: "Manchow Soup", price: 190, category: "Soups", description: "Popular Indo-Chinese vegetable soup." },
                { name: "Fried Ice Cream", price: 210, category: "Desserts", description: "Crispy fried vanilla ice cream ball." },
                { name: "Date Pancake", price: 190, category: "Desserts", description: "Chinese style crispy date filled pancake." },
                { name: "Kimchi Salad", price: 120, category: "Sides", description: "Spicy fermented cabbage salad." }
            ],
            cafe: [
                { name: "Cappuccino", price: 180, category: "Hot Coffee", description: "Espresso with steamed milk and foam." },
                { name: "Cafe Latte", price: 190, category: "Hot Coffee", description: "Smooth espresso with extra steamed milk." },
                { name: "Caramel Macchiato", price: 220, category: "Hot Coffee", description: "Espresso with vanilla and caramel drizzle." },
                { name: "Classic Cold Coffee", price: 210, category: "Cold Coffee", description: "Creamy blended cold coffee with ice cream." },
                { name: "Hazelnut Frappe", price: 240, category: "Cold Coffee", description: "Iced blended coffee with hazelnut flavor." },
                { name: "Iced Americano", price: 160, category: "Cold Coffee", description: "Espresso shots over ice and water." },
                { name: "Hot Chocolate", price: 200, category: "Beverages", description: "Rich Belgian chocolate with frothed milk." },
                { name: "Lemon Iced Tea", price: 140, category: "Beverages", description: "Refreshing iced tea with lemon twist." },
                { name: "Veg Cheese Sandwich", price: 160, category: "Sandwiches", description: "Grilled sandwich with veggies and cheese." },
                { name: "Peri Peri Chicken Wrap", price: 240, category: "Wraps", description: "Spicy chicken wrap with lettuce and mayo." },
                { name: "Paneer Tikka Sandwich", price: 220, category: "Sandwiches", description: "Fusions sandwich with Indian paneer tikka." },
                { name: "Blueberry Muffin", price: 120, category: "Bakery", description: "Freshly baked muffin with real blueberries." },
                { name: "Chocolate Brownie", price: 150, category: "Bakery", description: "Fudgy chocolate brownie with walnuts." },
                { name: "Croissant Classic", price: 110, category: "Bakery", description: "Flaky buttery French pastry." },
                { name: "Cheese Garlic Toasties", price: 130, category: "Snacks", description: "Crispy toast with garlic and melted cheese." }
            ],
            burgers: [
                { name: "Classic Veg Burger", price: 149, category: "Burgers", description: "Garden vegetable patty with herb mayo." },
                { name: "Aloo Tikki Burger", price: 99, category: "Burgers", description: "Indian style spiced potato patty burger." },
                { name: "Crispy Chicken Burger", price: 199, category: "Burgers", description: "Fried chicken breast with lettuce and cheese." },
                { name: "Double Cheese Tenderloin", price: 349, category: "Burgers", description: "Juicy beef patty with double cheddar." },
                { name: "Paneer King Burger", price: 249, category: "Burgers", description: "Crispy cottage cheese patty with spicy sauce." },
                { name: "BBQ Bacon Burger", price: 399, category: "Burgers", description: "Beef patty with bacon and smoky bbq sauce." },
                { name: "Peri Peri Fries", price: 129, category: "Sides", description: "Crispy fries tossed in peri peri spice." },
                { name: "Cheesy Loaded Fries", price: 189, category: "Sides", description: "Fries topped with cheese sauce and jalapeños." },
                { name: "Onion Rings", price: 149, category: "Sides", description: "Batter fried crispy onion rings." },
                { name: "Chicken Nuggets (10 pcs)", price: 229, category: "Sides", description: "Tender chicken nuggets with dip." },
                { name: "Vanilla Milkshake", price: 169, category: "Shakes", description: "Thick and creamy vanilla bean shake." },
                { name: "Oreo Mud Shake", price: 199, category: "Shakes", description: "Blended cookies and cream masterpiece." },
                { name: "Chocolate Lava Cake", price: 149, category: "Desserts", description: "Warm cake with molten chocolate center." },
                { name: "Coke (500ml)", price: 60, category: "Beverages", description: "Chilled Coca-Cola bottle." },
                { name: "Fresh Lime Soda", price: 90, category: "Beverages", description: "Sweet and salty lemon soda." }
            ],
            sushi: [
                { name: "Salmon Nigiri (2 pcs)", price: 320, category: "Sushi", description: "Fresh salmon over pressed vinegar rice." },
                { name: "Tuna Sashimi (3 pcs)", price: 380, category: "Sushi", description: "Slices of premium fresh tuna." },
                { name: "California Roll (8 pcs)", price: 499, category: "Sushi Rolls", description: "Crab sticks, avocado, and cucumber." },
                { name: "Spicy Tuna Roll (8 pcs)", price: 549, category: "Sushi Rolls", description: "Spicy tuna chop with sesame seeds." },
                { name: "Dragon Roll (8 pcs)", price: 649, category: "Sushi Rolls", description: "Eel roll topped with avocado slices." },
                { name: "Veg Tempura Roll (8 pcs)", price: 399, category: "Sushi Rolls", description: "Crispy fried vegetables inside rice roll." },
                { name: "Chicken Teriyaki Bowl", price: 450, category: "Bento & Bowls", description: "Grilled chicken with teriyaki sauce over rice." },
                { name: "Veg Gyoza (5 pcs)", price: 299, category: "Small Plates", description: "Pan-fried Japanese vegetable dumplings." },
                { name: "Edamame Salted", price: 249, category: "Small Plates", description: "Steamed green soybeans with sea salt." },
                { name: "Miso Soup", price: 180, category: "Soups", description: "Traditional soybean paste soup with tofu." },
                { name: "Matcha Ice Cream", price: 220, category: "Desserts", description: "Green tea flavored premium ice cream." },
                { name: "Tempura Prawns (4 pcs)", price: 480, category: "Small Plates", description: "Lightly battered crispy fried prawns." },
                { name: "Cucumber Salad (Sunomono)", price: 190, category: "Sides", description: "Pickled cucumber salad with rice vinegar." },
                { name: "Japanese Fried Chicken (Karaage)", price: 360, category: "Small Plates", description: "Ginger soy marinated fried chicken bites." }
            ],
            desserts: [
                { name: "Red Velvet Pastry", price: 150, category: "Pastries", description: "Classic red velvet with cream cheese frosting." },
                { name: "Belgian Chocolate Truffle", price: 180, category: "Pastries", description: "Rich dark chocolate layer cake." },
                { name: "Pineapple Cake slice", price: 120, category: "Pastries", description: "Fresh pineapple cream cake slice." },
                { name: "Assorted Macarons (Box of 6)", price: 450, category: "Gifts", description: "Colorful almond cookies with various fillings." },
                { name: "Chocolate Cheesecake", price: 220, category: "Cheesecakes", description: "Creamy baked cheesecake with chocolate." },
                { name: "New York Cheesecake", price: 240, category: "Cheesecakes", description: "Classic dense and creamy cheesecake." },
                { name: "Blueberry Cheesecake", price: 240, category: "Cheesecakes", description: "Cheesecake topped with blueberry compote." },
                { name: "Apple Pie", price: 190, category: "Warmers", description: "Traditional spiced apple filling in pastry." },
                { name: "Banana Walnut Cake", price: 160, category: "Dry Cakes", description: "Moist tea cake with walnuts and bananas." },
                { name: "Fruit Tart", price: 180, category: "Bakery", description: "Shortcrust pastry with custard and fresh fruit." },
                { name: "Choco Chip Cookies (2 pcs)", price: 90, category: "Cookies", description: "Classic buttery cookies with chocolate chips." },
                { name: "Oatmeal Raisin Cookie", price: 60, category: "Cookies", description: "Chewy oatmeal cookie with raisins." },
                { name: "Cold Brew Bottle", price: 180, category: "Beverages", description: "Slow steeped cold coffee concentrate." },
                { name: "Iced Peach Tea", price: 140, category: "Beverages", description: "Fruit flavored refreshing iced tea." }
            ]
        };

        const imagePlaceholder = (category: string) => {
            const map: Record<string, string> = {
                "Pizza": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
                "Pasta": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
                "Italian": "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400",
                "Japanese": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",
                "North Indian": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
                "Chinese": "https://images.unsplash.com/photo-1552611052-33e04de081de?w=400",
                "Burgers": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
                "Desserts": "https://images.unsplash.com/photo-1563729784474-d77db9b3a9e?w=400",
                "Cafe": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400"
            };
            return map[category] || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400";
        };

        const restaurants = [
            {
                name: "Gourmet Kitchen 1",
                description: "Italian • Pasta • Pizza • ₹₹₹",
                image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=60",
                rating: 4.8,
                deliveryTime: "25-30 min",
                minOrder: 300,
                tags: ["Italian", "Pizza", "Pasta"],
                menu: menuGenerators.italian.map(item => ({ ...item, image: imagePlaceholder(item.category) }))
            },
            {
                name: "Tandoori Nights",
                description: "North Indian • Mughlai • ₹₹",
                image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
                rating: 4.7,
                deliveryTime: "30-40 min",
                minOrder: 250,
                tags: ["Indian", "Tandoor", "Main Course"],
                menu: menuGenerators.indian.map(item => ({ ...item, image: imagePlaceholder("North Indian") }))
            },
            {
                name: "Wok & Walk",
                description: "Chinese • Asian • ₹₹",
                image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=800",
                rating: 4.4,
                deliveryTime: "20-30 min",
                minOrder: 200,
                tags: ["Chinese", "Asian", "Momos"],
                menu: menuGenerators.chinese.map(item => ({ ...item, image: imagePlaceholder("Chinese") }))
            },
            {
                name: "The Coffee Bean",
                description: "Cafe • Beverages • Snacks • ₹₹",
                image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
                rating: 4.6,
                deliveryTime: "15-20 min",
                minOrder: 150,
                tags: ["Cafe", "Coffee", "Snacks"],
                menu: menuGenerators.cafe.map(item => ({ ...item, image: imagePlaceholder("Cafe") }))
            },
            {
                name: "Burger Castle",
                description: "American • Burgers • Fast Food • ₹",
                image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800",
                rating: 4.5,
                deliveryTime: "20-25 min",
                minOrder: 100,
                tags: ["Burgers", "Fast Food", "Shakes"],
                menu: menuGenerators.burgers.map(item => ({ ...item, image: imagePlaceholder("Burgers") }))
            },
            {
                name: "Sushi Zen",
                description: "Japanese • Sushi • Ramen • ₹₹₹",
                image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
                rating: 4.9,
                deliveryTime: "40-50 min",
                minOrder: 500,
                tags: ["Japanese", "Sushi", "Authentic"],
                menu: menuGenerators.sushi.map(item => ({ ...item, image: imagePlaceholder("Japanese") }))
            },
            {
                name: "Pastry Passion",
                description: "Bakery • Desserts • Cakes • ₹₹",
                image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800",
                rating: 4.8,
                deliveryTime: "25-35 min",
                minOrder: 200,
                tags: ["Bakery", "Desserts", "Cakes"],
                menu: menuGenerators.desserts.map(item => ({ ...item, image: imagePlaceholder("Desserts") }))
            }
        ];

        await Restaurant.insertMany(restaurants);

        return NextResponse.json({
            message: 'Database seeded successfully with 100+ menu items across 7 restaurants',
            count: 100
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
    }
}
