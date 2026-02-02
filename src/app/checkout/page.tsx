"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart();
    const router = useRouter();
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        zip: "",
        paymentMethod: "card"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const orderData = {
                items: items.map(item => ({
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price,
                    image: item.image
                })),
                totalAmount: total,
                deliveryDetails: {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    address: formData.address,
                    city: formData.city,
                    zip: formData.zip
                },
                paymentMethod: formData.paymentMethod
            };

            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (res.ok) {
                const data = await res.json();
                clearCart();
                // Pass the order ID to the tracking page if needed, for now just redirect
                router.push('/track-order');
            } else {
                alert("Failed to place order. Please try again.");
            }
        } catch (error) {
            console.error("Checkout Error:", error);
            alert("An error occurred.");
        }
    };

    if (items.length === 0) {
        return (
            <main className="min-h-screen pt-[120px] pb-20 container text-center">
                <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
                <p className="text-gray-400 mb-8">Add some delicious food to your cart before checking out.</p>
                <Link href="/" className="btn btn-primary">Browse Restaurants</Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen pt-[120px] pb-20 container">
            <h1 className="text-4xl font-bold mb-8 text-center md:text-left">Checkout</h1>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-12">
                {/* Left Column: Forms */}
                <div className="space-y-8">
                    {/* Delivery Details */}
                    <section className="bg-[var(--bg-card)] p-8 rounded-2xl border border-[var(--border-light)]">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">1</span>
                            Delivery Details
                        </h2>
                        <form id="checkout-form" onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-300 mb-2">Street Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-gray-300 mb-2">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-gray-300 mb-2">ZIP Code</label>
                                <input
                                    type="text"
                                    name="zip"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                    onChange={handleChange}
                                />
                            </div>
                        </form>
                    </section>

                    {/* Payment Method */}
                    <section className="bg-[var(--bg-card)] p-8 rounded-2xl border border-[var(--border-light)]">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm">2</span>
                            Payment Method
                        </h2>
                        <div className="space-y-4">
                            <label className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] cursor-pointer hover:border-primary transition-colors">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="card"
                                    defaultChecked
                                    className="accent-primary w-5 h-5"
                                    onChange={handleChange}
                                />
                                <div className="flex items-center justify-between flex-1">
                                    <span className="font-semibold">Credit/Debit Card</span>
                                    <div className="flex gap-2">
                                        {/* Icons could go here */}
                                        <span className="text-xs bg-white/10 px-2 py-1 rounded">VISA</span>
                                        <span className="text-xs bg-white/10 px-2 py-1 rounded">MC</span>
                                    </div>
                                </div>
                            </label>
                            <label className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] cursor-pointer hover:border-primary transition-colors">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="paypal"
                                    className="accent-primary w-5 h-5"
                                    onChange={handleChange}
                                />
                                <span className="font-semibold">PayPal</span>
                            </label>
                            <label className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] cursor-pointer hover:border-primary transition-colors">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="cod"
                                    className="accent-primary w-5 h-5"
                                    onChange={handleChange}
                                />
                                <span className="font-semibold">Cash on Delivery</span>
                            </label>
                        </div>

                        {formData.paymentMethod === 'card' && (
                            <div className="mt-6 grid grid-cols-2 gap-6 animate-in">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Card Number</label>
                                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Expiry</label>
                                    <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">CVC</label>
                                    <input type="text" placeholder="123" className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary" />
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                {/* Right Column: Order Summary */}
                <div className="relative">
                    <div className="sticky top-[100px] bg-[var(--bg-card)] rounded-2xl p-6 border border-[var(--border-light)] shadow-xl">
                        <h3 className="text-xl font-bold mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-1">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-4 items-center">
                                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-sm line-clamp-1">{item.name}</p>
                                        <p className="text-gray-400 text-xs text-sm">{item.quantity} x ₹{item.price}</p>
                                    </div>
                                    <div className="font-bold text-primary">
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-[var(--border-light)] pt-4 space-y-2">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Delivery Fee</span>
                                <span>{total > 500 ? 'Free' : '₹40.00'}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>GST (5%)</span>
                                <span>₹{(total * 0.05).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold pt-4 border-t border-[var(--border-light)] mt-4 text-white">
                                <span>Total</span>
                                <span>₹{(total + (total > 500 ? 0 : 40) + (total * 0.05)).toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            className="btn btn-primary w-full mt-8 py-4 text-lg"
                        >
                            Place Order
                        </button>

                        <p className="text-center text-xs text-gray-500 mt-4">
                            By placing an order, you agree to our Terms of Service.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
