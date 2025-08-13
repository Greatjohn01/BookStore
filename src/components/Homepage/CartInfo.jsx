'use client';
import React from 'react';
import { GiShoppingCart } from "react-icons/gi";
import { AiOutlineArrowLeft } from 'react-icons/ai';
import Link from 'next/link';

const CartInfo = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
            {/* Navbar */}
            <div className="w-full bg-white shadow-md py-4 px-6 flex justify-between items-center">
                <h1 className="text-xl font-semibold text-gray-900">My Store</h1>
                <Link href="/cart" className="relative">
                    <GiShoppingCart className="text-2xl text-gray-800" />
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">0</span>
                </Link>
            </div>

            {/* Empty Cart Message */}
            <div className="text-center mt-20">
                <GiShoppingCart className="text-6xl text-gray-400 mb-6 mx-auto" />
                <h2 className="text-2xl font-semibold text-gray-900">Your cart is empty</h2>
                <p className="text-gray-500 mt-2">Looks like you haven’t added anything to your cart yet.</p>

                <Link href={'/allbooks'}>
                    <button className="mt-6 inline-flex items-center gap-2 bg-gray-900 hover:bg-blue-700 text-white font-medium py-2 px-5 rounded-lg transition duration-300">
                        <AiOutlineArrowLeft className="text-lg" />
                        Continue Shopping
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default CartInfo;