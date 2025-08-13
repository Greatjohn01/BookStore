'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    AiOutlineEye,
    AiOutlineEyeInvisible,
    AiFillMail,
    AiFillLock,
    AiOutlineUser,
} from 'react-icons/ai';
import { FiBookOpen } from "react-icons/fi";

const SignUp = () => {
    const router = useRouter();
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        agree: false,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.agree) return setError('You must agree to the terms and conditions.');
        if (form.password !== form.confirmPassword)
            return setError('Passwords do not match.');

        // Simulate API call and redirect
        console.log('Signup payload:', form);
        await new Promise((resolve) => setTimeout(resolve, 1000));

        router.push('/verify-email');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F6F2EA] to-white p-4">

            <div className='w-full max-w-md'>

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center space-x-2 group">
                        <div className="p-3 rounded-xl bg-[#0f172a] shadow-lg group-hover:scale-105 transition">
                            <FiBookOpen className="h-8 w-8 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-[#0f172a]">BookStore</span>
                    </div>
                    <p className="text-gray-500 mt-2">Join thousands of readers who have discovered their favorite books with us.</p>
                </div>


                <div className="w-full max-w-lg bg-white shadow-xl rounded-xl p-6">
                    <h2 className="text-2xl font-bold text-[#0f172a] text-center mb-2">Create Account</h2>
                    <p className="text-sm text-center text-gray-500 mb-6">Join the BookStore community</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-[#0f172a]">Full Name</label>
                            <div className="relative mt-1">
                                <AiOutlineUser className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    name="name"
                                    type="text"
                                    autoComplete='name'
                                    required
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f172a]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[#0f172a]">Email Address</label>
                            <div className="relative mt-1">
                                <AiFillMail className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    name="email"
                                    type="email"
                                    autoComplete='email'
                                    required
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f172a]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[#0f172a]">Password</label>
                            <div className="relative mt-1">
                                <AiFillLock className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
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

                        <div>
                            <label className="text-sm font-medium text-[#0f172a]">Confirm Password</label>
                            <div className="relative mt-1">
                                <AiFillLock className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    name="confirmPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f172a]"
                                />
                            </div>
                        </div>

                        <div className="text-sm text-gray-600">
                            <label className="flex items-start space-x-2">
                                <input
                                    type="checkbox"
                                    name="agree"
                                    checked={form.agree}
                                    onChange={handleChange}
                                    className="mt-1 accent-[#0f172a]"
                                />
                                <span>
                                    I agree to the{' '}
                                    <details className="inline">
                                        <summary className="text-[#0f172a] hover:underline cursor-pointer inline">Terms & Conditions</summary>
                                        <p className="mt-1 bg-gray-100 p-2 rounded text-sm shadow">By creating an account, you agree to abide by all our community rules and privacy policies set forth by BookStore. You can review our policies at any time.</p>
                                    </details>
                                </span>
                            </label>
                        </div>

                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                        <button
                            type="submit"
                            className="w-full py-2 bg-[#0f172a] text-white font-semibold rounded-lg hover:bg-gray-600 transition"
                        >
                            Create Account
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Already have an account?{' '}
                        <Link href="/login" className="text-[#0f172a] hover:underline font-medium">
                            Sign In
                        </Link>
                    </p>
                </div>


            </div>

        </div>
    );
};
export default SignUp;