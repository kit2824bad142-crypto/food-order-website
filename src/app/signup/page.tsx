export default function Signup() {
    return (
        <main className="min-h-screen pt-[100px] flex items-center justify-center bg-[var(--bg-page)] relative overflow-hidden">
            {/* Ambient Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[var(--primary)] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00d4ff] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="w-full max-w-md p-8 bg-[var(--bg-card)] rounded-2xl shadow-2xl border border-[var(--border-light)] relative z-10 animate-in mx-4">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                    <p className="text-gray-400">Join Crave and start ordering today</p>
                </div>

                <form className="flex flex-col gap-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                placeholder="John"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                                placeholder="Doe"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-light)] text-white focus:outline-none focus:border-primary transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="flex items-center text-sm">
                        <label className="flex items-center gap-2 cursor-pointer text-gray-400 hover:text-white transition-colors">
                            <input type="checkbox" className="accent-primary" />
                            <span>I agree to the <a href="#" className="text-primary hover:underline">Terms</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a></span>
                        </label>
                    </div>

                    <button className="btn btn-primary w-full py-3 mt-2">
                        Sign Up
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Already have an account? <a href="/login" className="text-primary font-bold hover:underline">Log In</a>
                </div>
            </div>
        </main>
    );
}
