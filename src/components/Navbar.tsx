"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const { items } = useCart();
    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="fixed top-0 w-full z-50 bg-opacity-90 bg-[#050505] backdrop-blur-md border-b border-[rgba(255,255,255,0.05)]">
            <div className="container flex items-center justify-between h-[80px]">
                <Link href="/" className="text-2xl font-bold text-white tracking-tight hover:opacity-80 transition-opacity">
                    Crave<span className="text-primary">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                    <Link href="/#restaurants" className="hover:text-primary transition-colors">Restaurants</Link>
                    <Link href="/#categories" className="hover:text-primary transition-colors">Cuisines</Link>
                    <Link href="/track-order" className="hover:text-primary transition-colors">Track Order</Link>
                </div>

                <div className="flex items-center gap-6">
                    <Link href="/track-order" className="relative group p-2">
                        <span className="text-xl">🛒</span>
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#050505]">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <div className="hidden sm:flex items-center gap-4">
                        <Link href="/login" className="text-sm font-medium hover:text-white text-gray-400">Log In</Link>
                        <Link href="/signup" className="btn btn-primary px-6 py-2">Sign Up</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
