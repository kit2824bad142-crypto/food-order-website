"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Hero() {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // For now, scroll to restaurants. In a real app, this would filter the list.
        const section = document.getElementById("restaurants");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&q=80"
                    alt="Delicious Burger"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] via-transparent to-black/60"></div>
            </div>

            <div className="container relative z-10 text-center animate-in">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    Satisfy Your <span className="text-primary">Cravings</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                    Experience the finest food from top local restaurants, delivered fresh and fast to your doorstep.
                </p>

                {/* Search Bar Functionality */}
                <form
                    onSubmit={handleSearch}
                    className="flex flex-col md:flex-row items-center justify-center gap-4 bg-white/5 backdrop-blur-xl p-2 rounded-2xl md:rounded-full border border-white/10 max-w-2xl mx-auto mb-10"
                >
                    <div className="flex-1 w-full px-6 py-3 flex items-center gap-3">
                        <span className="text-gray-400">🔍</span>
                        <input
                            type="text"
                            placeholder="Search for restaurants or food..."
                            className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full md:w-auto px-10 py-4 md:rounded-full">
                        Order Now
                    </button>
                </form>

                <div className="flex items-center justify-center gap-8 text-sm text-gray-400 font-medium">
                    <span className="flex items-center gap-2">🔥 Burger</span>
                    <span className="flex items-center gap-2">🍕 Pizza</span>
                    <span className="flex items-center gap-2">🍣 Sushi</span>
                </div>
            </div>
        </section>
    );
}
