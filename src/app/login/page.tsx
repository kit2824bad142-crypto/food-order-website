export default function Login() {
    return (
        <main className="min-h-screen pt-[100px] flex items-center justify-center bg-[var(--bg-page)] relative overflow-hidden">
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--primary)] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00d4ff] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="w-full max-w-md p-8 bg-[var(--bg-card)] rounded-2xl shadow-2xl border border-[var(--border-light)] relative z-10 animate-in mx-4">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                    <p className="text-gray-400">Sign in to continue your food journey</p>
                </div>

                <form className="flex flex-col gap-6">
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

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer text-gray-400 hover:text-white transition-colors">
                            <input type="checkbox" className="accent-primary" />
                            Remember me
                        </label>
                        <a href="#" className="text-primary hover:underline">Forgot Password?</a>
                    </div>

                    <button className="btn btn-primary w-full py-3 mt-2">
                        Log In
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Sign Up</a>
                </div>
            </div>
        </main>
    );
}
