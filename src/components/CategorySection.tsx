import Link from "next/link";
import Image from "next/image";

export default function CategorySection() {
    const categories = [
        { name: "Burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", href: "#restaurants" },
        { name: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400", href: "#restaurants" },
        { name: "Sushi", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400", href: "#restaurants" },
        { name: "Desserts", img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400", href: "#restaurants" }
    ];

    return (
        <section id="categories" className="py-20">
            <div className="container">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-bold">Popular Categories</h2>
                    <Link href="#restaurants" className="text-primary text-sm font-medium hover:underline">View all</Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.name}
                            href={cat.href}
                            className="group cursor-pointer relative h-48 rounded-3xl overflow-hidden border border-white/5 active:scale-95 transition-transform"
                        >
                            <Image
                                src={cat.img}
                                alt={cat.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{cat.name}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
