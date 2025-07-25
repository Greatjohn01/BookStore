'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
    AiOutlineEye,
    AiOutlineEyeInvisible,
    AiFillMail,
    AiFillLock,
    AiFillFacebook,
} from 'react-icons/ai';
import { FcGoogle } from "react-icons/fc";
import { FiBookOpen } from "react-icons/fi";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log('Login attempt:', { email, password });
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F6F2EA] to-white p-4">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center space-x-2 group">
                        <div className="p-3 rounded-xl bg-[#0f172a] shadow-lg group-hover:scale-105 transition">
                            <FiBookOpen className="h-8 w-8 text-white"/>
                        </div>
                        <span className="text-2xl font-bold text-[#0f172a]">BookStore</span>
                    </div>
                    <p className="text-gray-500 mt-2">We're glad to see you again! Please sign in to continue exploring your favorite books.</p>
                </div>

                <div className="bg-white shadow-xl rounded-xl backdrop-blur-md p-6">
                    <h2 className="text-2xl font-bold text-[#0f172a] text-center mb-2">Sign In</h2>
                    <p className="text-sm text-center text-gray-500 mb-6">
                        Enter your credentials to access your account
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-[#0f172a]">
                                Email Address
                            </label>
                            <div className="relative mt-1">
                                <AiFillMail className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f172a]"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="text-sm font-medium text-[#0f172a]">
                                Password
                            </label>
                            <div className="relative mt-1">
                                <AiFillLock className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f172a]"
                                />
                                <button
                                    type="button"
                                    className="absolute right-2 top-2 text-gray-500"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember + Forgot */}
                        <div className="flex items-center justify-between text-sm text-[#0f172a]">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded border-gray-300 accent-[#0f172a]" />
                                <span>Remember me</span>
                            </label>
                            <Link href="/forgot-password" className="text-[#0f172a] hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-2 bg-[#0f172a] text-white font-semibold rounded-lg hover:bg-gray-600 transition"
                        >
                            {isLoading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-6 border-t border-gray-200" />

                    {/* Social login */}
                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-center gap-2 text-[#0f172a] border border-gray-300 rounded-lg py-2 hover:bg-[#F6F2EA] transition">
                            <FcGoogle />
                            Continue with Google
                        </button>
                        <button className="w-full flex items-center justify-center gap-2 text-[#0f172a] border border-gray-300 rounded-lg py-2 hover:bg-[#F6F2EA] transition">
                            <AiFillFacebook className="text-blue-600" />
                            Continue with Facebook
                        </button>
                    </div>

                    {/* Sign up link */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        Don&apos;t have an account?{' '}
                        <Link href="/signup" className="text-[#0f172a] hover:text-gray-600 font-medium">
                            Sign Up
                        </Link>
                    </p>
                </div>

                {/* Footer links */}
                <div className="text-center mt-6 text-sm text-gray-400 space-x-4">
                    <Link href="/privacy" className="hover:text-[#0f172a]">
                        Privacy Policy
                    </Link>
                    <span>•</span>
                    <Link href="/terms" className="hover:text-[#0f172a]">
                        Terms of Service
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;