import React from 'react'
import Logo from './Logo'

const Footer = () => {
    return (
        <footer className='bg-gray-100 py-12 px-4'>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm h-30">

                    {/* BookStore Column */}
                    <div>
                        <div className="text-lg font-bold mb-2 flex items-center gap-2">
                            <Logo/>
                            <span className="text-xl font-bold text-[#0f172a]">BookStore</span>
                        </div>
                            <p className='text-[17px] text-shadow-gray-400'>Your trusted destination for quality books and exceptional reading experiences.</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg text-[#0f172a]">Quick Links</h4>
                        <ul className="space-y-1 text-[17px] text-shadow-gray-400">
                            <li><a href="#" className="hover:text-blue-600">All Books</a></li>
                            <li><a href="#" className="hover:text-blue-600">Bestsellers</a></li>
                            <li><a href="#" className="hover:text-blue-600">New Releases</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg text-[#0f172a]">Support</h4>
                        <ul className="space-y-1 text-[17px] text-shadow-gray-400">
                            <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
                            <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                            <li><a href="#" className="hover:text-blue-600">Returns</a></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg text-[#0f172a]">Connect</h4>
                        <ul className="space-y-1 text-[17px] text-shadow-gray-400">
                            <li><a href="#" className="hover:text-blue-600">Newsletter</a></li>
                            <li><a href="#" className="hover:text-blue-600">Social Media</a></li>
                            <li><a href="#" className="hover:text-blue-600">Blog</a></li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="h-15 pt-8 mt-10 text-center text-[17px] text-shadow-gray-400 border-t border-gray-200">
                    &copy; 2025 BookStore. All rights reserved.
                </div>
        </footer>

    )
}

export default Footer
