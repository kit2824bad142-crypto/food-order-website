"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface MenuItemProps {
    name: string;
    description: string;
    price: number;
    image: string;
}

export default function MenuItem({ name, description, price, image }: MenuItemProps) {
    const { addToCart } = useCart();

    return (
        <div className="flex gap-4 p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-primary/50 transition-colors group">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                <Image src={image} alt={name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <h4 className="font-bold text-lg mb-1">{name}</h4>
                    <p className="text-sm text-gray-400 line-clamp-2">{description}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-primary">₹{price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart({ name, price, image })}
                        className="w-8 h-8 rounded-full bg-[var(--bg-surface)] hover:bg-primary flex items-center justify-center transition-colors text-white"
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}
