'use client'
import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { GiShoppingCart } from "react-icons/gi";
import { IoMenu } from "react-icons/io5";
import Logo from "./Logo";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Logo />
            <span className="text-xl font-bold text-[#0f172a]">BookStore</span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-8 font-medium text-sm">
            <Link href={'/'}><div className="hover:text-blue-700">Home</div></Link>
            <Link href={'/allbooks'}><div className="hover:text-blue-700">All Books</div></Link>
            <Link href={'/publishbook'}><div className="hover:text-blue-700">Publish Books</div></Link>
          </nav>

          {/* Buttons & Icons */}
          <div className="hidden md:flex items-center space-x-4">

            {/* Login & Sign Up */}
            <Link href={'/login'}>
              <button className="text-[#0f172a] hover:bg-gray-200 text-sm font-medium px-3 rounded-md whitespace-nowrap gap-2 justify-center items-center h-9 inline-flex">
                Login
              </button>
            </Link>
            <Link href={'/signup'}>
              <button className="text-white bg-gray-900 text-sm font-semibold px-3 rounded-md whitespace-nowrap gap-2 justify-center items-center h-9 hover:shadow-glow transform hover:scale-105 shadow-medium">
                Sign Up
              </button>
            </Link>

            {/* Icons */}
            <CiHeart className="w-5 h-5 text-gray-700 cursor-pointer" />
            <Link href={'/cartinfo'}><GiShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" /></Link>
          </div>

          {/* Hamburger Menu */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              <IoMenu className="w-6 h-6 text-gray-800" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4">
          <Link href="/">
            <div className="block py-2 hover:text-blue-700">Home</div>
          </Link>

          <Link href="/allbooks">
            <div className="block py-2 hover:text-blue-700">All Books</div>
          </Link>

          <Link href="/publishbook">
            <div className="block py-2 hover:text-blue-700">Publish Books</div>
          </Link>

          <Link href="/login">
            <button className="flex w-full text-[#0f172a] hover:bg-gray-200 text-sm font-medium py-2 rounded-md mt-2">
              Login
            </button>
          </Link>

          <Link href="/signup">
            <button className="flex h-auto w-auto text-white  text-sm bg-gray-900 font-semibold py-2 rounded-md mt-2 hover:shadow-glow transform hover:scale-105 shadow-medium">
              Sign Up
            </button>
          </Link>

        </div>
      )}
    </div>
  );
}
export default Navbar;