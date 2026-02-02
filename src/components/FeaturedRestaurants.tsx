import Image from "next/image";
import Link from "next/link";
import dbConnect from "@/lib/db";
import Restaurant from "@/models/Restaurant";

async function getRestaurants() {
    await dbConnect();
    const restaurants = await Restaurant.find({}).lean();
    // Serialize complex objects like _id to strings if necessary, though .lean() helps.
    // We need to convert _id to string manually to avoid warnings with component props if any passed down.
    return restaurants.map(r => ({
        ...r,
        _id: r._id.toString(),
    }));
}

export default async function FeaturedRestaurants() {
    const restaurants = await getRestaurants();

    return (
        <section id="restaurants" className="py-20 bg-[var(--bg-surface)]">
            <div className="container">
                <h2 className="text-3xl font-bold mb-10">Featured Restaurants</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {restaurants.map((restaurant) => (
                        <Link key={restaurant._id} href={`/restaurant/${restaurant._id}`} className="block group">
                            <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 shadow-xl border border-[var(--border-light)] h-full flex flex-col">
                                <div className="relative h-48">
                                    <Image
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/20">
                                        {restaurant.deliveryTime}
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{restaurant.name}</h3>
                                        <span className="text-primary font-bold">★ {restaurant.rating}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-4">{restaurant.description}</p>
                                    <div className="border-t border-[var(--border-light)] pt-4 flex items-center justify-between mt-auto">
                                        <span className="text-sm text-gray-300">Min. ₹{restaurant.minOrder}</span>
                                        <span className="text-primary text-sm font-semibold hover:underline">View Menu</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
