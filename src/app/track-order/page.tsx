"use client";

import { useState } from "react";
import Link from "next/link";

export default function TrackOrder() {
    const [orderId, setOrderId] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [foundOrder, setFoundOrder] = useState(true); // Default to true for demo purposes

    const steps = [
        { title: "Order Placed", description: "We have received your order", time: "12:30 PM", status: "completed" },
        { title: "Preparing", description: "The restaurant is preparing your food", time: "12:45 PM", status: "current" },
        { title: "On the way", description: "Our driver is picking up your order", time: "Pending", status: "upcoming" },
        { title: "Delivered", description: "Enjoy your meal!", time: "Pending", status: "upcoming" },
    ];

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSearching(true);
        // Simulate an API call
        setTimeout(() => {
            setIsSearching(false);
            setFoundOrder(true);
        }, 800);
    };

    return (
        <main className="min-h-screen pt-[120px] pb-20 bg-[var(--bg-page)]">
            <div className="container max-w-2xl">
                {/* Search Bar */}
                <div className="mb-10 animate-in">
                    <h1 className="text-4xl font-bold mb-6 text-center">Track Your Order</h1>
                    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 p-2 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-light)] shadow-xl">
                        <input
                            type="text"
                            placeholder="Enter Order ID (e.g. CR-88291)"
                            className="flex-1 bg-transparent px-6 py-4 outline-none text-white placeholder:text-gray-500"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary px-10 py-4 md:rounded-xl">
                            {isSearching ? "Searching..." : "Track Now"}
                        </button>
                    </form>
                </div>

                {foundOrder && (
                    <div className="bg-[var(--bg-card)] rounded-3xl p-8 border border-[var(--border-light)] shadow-2xl animate-in">
                        <div className="flex justify-between items-start mb-10 pb-6 border-b border-white/5">
                            <div>
                                <h2 className="text-xl font-bold mb-1">Status: <span className="text-primary">Preparing</span></h2>
                                <p className="text-gray-400 text-sm">Order #{orderId || "CR-88291"}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-primary font-bold">ETA: 25 Mins</p>
                                <p className="text-gray-400 text-xs">Arriving at 1:15 PM</p>
                            </div>
                        </div>

                        {/* Order Progress Line */}
                        <div className="space-y-10 relative">
                            {/* Vertical Line */}
                            <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-zinc-800 z-0"></div>

                            {steps.map((step, index) => (
                                <div key={index} className="flex gap-6 relative z-10">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-[var(--bg-card)] ${step.status === 'completed' ? 'bg-primary' :
                                            step.status === 'current' ? 'bg-primary animate-pulse' : 'bg-zinc-800'
                                        }`}>
                                        {step.status === 'completed' && <span className="text-white text-xs">✓</span>}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <h3 className={`font-bold ${step.status === 'upcoming' ? 'text-gray-500' : 'text-white'}`}>
                                                {step.title}
                                            </h3>
                                            <span className="text-xs text-gray-500">{step.time}</span>
                                        </div>
                                        <p className="text-sm text-gray-400">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row gap-4">
                            <button className="btn btn-outline flex-1 py-4">Contact Support</button>
                            <Link href="/" className="btn btn-primary flex-1 py-4 text-center">Back to Home</Link>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
