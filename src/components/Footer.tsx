import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-20 border-t border-[var(--border-light)] bg-black/20">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-2">
                        <div className="text-3xl font-bold text-white mb-6">
                            Crave<span className="text-primary">.</span>
                        </div>
                        <p className="text-gray-400 max-w-sm mb-8">
                            Order from the best restaurants in your city and have it delivered to your doorstep in minutes.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Explore</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><Link href="/#restaurants" className="hover:text-primary transition-colors">Restaurants</Link></li>
                            <li><Link href="/#categories" className="hover:text-primary transition-colors">Cuisines</Link></li>
                            <li><Link href="/track-order" className="hover:text-primary transition-colors">Track Order</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Support</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
                    <p>&copy; 2026 Crave Food Delivery. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
                        <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
                        <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
