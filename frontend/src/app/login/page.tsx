'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.access_token);
        router.push('/dashboard');
      } else {
        setError(data.detail || 'Login failed');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-pink-50 to-purple-50 relative overflow-hidden">
      {/* Soft Background Shapes */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20 w-[400px] h-[400px] bg-brand-pink/20 rounded-full blur-3xl"
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full relative z-10 mx-4"
      >
        <div className="glass-light p-12 rounded-[3rem] border-brand-pink-dark soft-shadow">
          <div className="text-center mb-10">
            <motion.div
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="w-20 h-20 bg-brand-pink rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-brand-pink-dark shadow-lg"
            >
              <span className="text-brand-black font-serif italic text-3xl font-bold">DbT</span>
            </motion.div>
            <h2 className="text-4xl font-black text-brand-black tracking-tight mb-2">
              Welcome Back
            </h2>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Sign in to your account</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-red-50 text-red-600 p-4 rounded-2xl border-2 border-red-100 text-sm font-bold"
              >
                {error}
              </motion.div>
            )}

            <div className="space-y-5">
              <div className="relative group">
                <label className="block text-xs font-black text-gray-700 uppercase tracking-wide ml-2 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    className="block w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-brand-pink-dark outline-none transition-all font-medium text-brand-black placeholder-gray-400"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="block text-xs font-black text-gray-700 uppercase tracking-wide ml-2 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    className="block w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-brand-pink-dark outline-none transition-all font-medium text-brand-black placeholder-gray-400"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="relative w-full group/btn mt-8"
            >
              <div className="absolute -inset-1 bg-brand-pink-dark rounded-2xl blur opacity-30 group-hover/btn:opacity-60 transition duration-300"></div>
              <div className="relative w-full py-5 bg-brand-black text-white rounded-2xl font-black uppercase tracking-wide text-sm flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl">
                {loading ? 'Signing in...' : (
                  <>
                    Sign In <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </div>
            </button>

            <div className="text-center mt-8">
              <Link href="/register" className="text-sm font-bold text-brand-pink-dark hover:text-brand-black transition-all">
                Don't have an account? <span className="underline">Sign up</span>
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
