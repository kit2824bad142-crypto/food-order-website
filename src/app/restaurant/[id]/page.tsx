import Image from "next/image";
import MenuItem from "@/components/MenuItem";
import CartSummary from "@/components/CartSummary";
import dbConnect from "@/lib/db";
import Restaurant from "@/models/Restaurant";
import { notFound } from "next/navigation";

// Define the Menu Item structure
interface MenuItemData {
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

// Helper to fetch data
async function getRestaurant(id: string) {
    try {
        await dbConnect();
        const restaurant = await Restaurant.findById(id).lean();
        if (!restaurant) return null;
        return {
            ...restaurant,
            _id: restaurant._id.toString(),
            menu: restaurant.menu.map((item: any) => ({
                ...item,
                _id: item._id?.toString()
            }))
        };
    } catch (error) {
        return null;
    }
}

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export default async function RestaurantPage(props: Props) {
    const params = await props.params;
    const restaurant = await getRestaurant(params.id);

    if (!restaurant) {
        notFound();
    }

    // Group menu by category
    const groupedMenu: Record<string, MenuItemData[]> = {};
    restaurant.menu.forEach((item: MenuItemData) => {
        const category = item.category || "General";
        if (!groupedMenu[category]) {
            groupedMenu[category] = [];
        }
        groupedMenu[category].push(item);
    });

    return (
        <main className="min-h-screen pt-[80px] pb-20">
            {/* Restaurant Header */}
            <div className="relative h-[300px] w-full">
                <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-8 container">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-2">{restaurant.name}</h1>
                            <p className="text-gray-300 text-lg mb-4">{restaurant.description}</p>
                            <div className="flex items-center gap-4 text-sm">
                                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full font-bold">Open Now</span>
                                <span className="flex items-center gap-1">⭐ {restaurant.rating}</span>
                                <span>🕒 {restaurant.deliveryTime}</span>
                            </div>
                        </div>
                        <button className="btn btn-primary">
                            ❤️ Favorite
                        </button>
                    </div>
                </div>
            </div>

            {/* Menu Content */}
            <div className="container mt-12 grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8">
                {/* Menu Sections */}
                <div className="space-y-12">
                    {Object.entries(groupedMenu).map(([category, items]) => (
                        <section key={category}>
                            <h2 className="text-2xl font-bold mb-6">{category}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {items.map((item) => (
                                    <MenuItem
                                        key={item.name}
                                        name={item.name}
                                        description={item.description}
                                        price={item.price}
                                        image={item.image}
                                    />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Cart Sidebar (Sticky) */}
                <div className="relative">
                    <CartSummary />
                </div>
            </div>
        </main>
    );
}
