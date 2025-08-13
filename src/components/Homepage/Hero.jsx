import React from 'react'
import Link from 'next/link'

const Hero = () => {
    return (
        <section className="text-center py-20 px-4 bg-gradient-to-br from-blue-300 via-white to-purple-300">

            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                Discover Your Next <br className="hidden sm:block" /> <span className='text-blue-600'> Great Read </span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto text-lg mb-6">
                Explore our curated collection of books across all genres. From
                bestsellers to hidden gems, find your perfect book today.
            </p>

            <div className="flex justify-center gap-4 flex-wrap">
                <Link href="/allbooks">
                    <div className="bg-gray-900 text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition cursor-pointer">Browse All Books</div>
                </Link>

                <Link href="/featured">
                    <div className="bg-white border border-gray-300 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition cursor-pointer">Featured Books</div>
                </Link>
            </div>

        </section>
    )
}
export default Hero



