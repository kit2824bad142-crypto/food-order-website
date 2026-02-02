"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartSummary() {
    const { items, total, updateQuantity, removeFromCart } = useCart();

    const isEmpty = items.length === 0;

    return (
        <div className="sticky top-[100px] bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border-light)] shadow-xl">
            <h3 className="text-xl font-bold mb-4">Your Order</h3>

            {isEmpty ? (
                <div className="flex flex-col gap-4 mb-6 text-center py-8 text-gray-500">
                    <p>Your cart is empty.</p>
                    <p className="text-sm">Add items from the menu to start your order.</p>
                </div>
            ) : (
                <div className="space-y-4 mb-6">
                    <div className="max-h-[300px] overflow-y-auto space-y-4 pr-1">
                        {items.map((item) => (
                            <div key={item.id} className="flex justify-between items-center bg-[var(--bg-surface)] p-3 rounded-lg">
                                <div className="flex-1">
                                    <p className="font-semibold text-sm">{item.name}</p>
                                    <p className="text-primary text-xs">₹{(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="w-6 h-6 flex items-center justify-center rounded bg-zinc-800 hover:bg-zinc-700 text-xs"
                                    >
                                        -
                                    </button>
                                    <span className="text-sm w-4 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="w-6 h-6 flex items-center justify-center rounded bg-zinc-800 hover:bg-zinc-700 text-xs"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-[var(--border-light)] pt-4 space-y-2">
                        <div className="flex justify-between text-sm text-gray-400">
                            <span>Subtotal</span>
                            <span>₹{total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>₹{total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            )}

            <Link href="/checkout">
                <button className="btn btn-primary w-full disabled:opacity-50" disabled={isEmpty}>
                    Checkout
                </button>
            </Link>

            {/* Visual Feedback for non-empty cart */}
            {!isEmpty && (
                <div className="mt-4 text-xs text-center text-gray-400">
                    Free delivery on orders over ₹500
                </div>
            )}
        </div>
    );
}
