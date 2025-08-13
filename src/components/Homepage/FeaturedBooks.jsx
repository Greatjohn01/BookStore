import React from 'react'
import { FiHeart } from "react-icons/fi";
import Link from 'next/link';

const books = [
    {
        id: 1,
        title: "The Digital Revolution",
        author: "Sarah Johnson",
        description: "A comprehensive guide to understanding our digital world",
        price: "$24.99",
        image: "/Images/gurus.jpeg",
    },
    {
        id: 2,
        title: "Modern Programming",
        author: "Alex Chen",
        description: "Master the art of modern software development",
        price: "$29.99",
        image: "/Images/codes.jpeg",
    },
    {
        id: 3,
        title: "Creative Thinking",
        author: "Maria Garcia",
        description: "Unlock your creative potential with proven techniques",
        price: "$19.99",
        image: "/Images/developer.jpeg",
    },
];

const FeaturedBooks = () => {
    return (
        <div className="py-16 px-4 bg-purple-100">
            <div className="max-w-7xl mx-auto">
                <div className='text-lg text-gray-500 mb-15'>
                    <h2 className="text-3xl font-bold text-center mb-5 text-gray-800">
                        Featured Books
                    </h2>
                    <p className='flex justify-center'>Handpicked selections from our bestselling collection</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {books.map((book) => (
                        <div
                            key={book.id}
                            className="bg-white rounded overflow-hidden shadow hover:shadow-md transition"
                        >
                            <img
                                src={book.image}
                                alt={book.title}
                                className="h-[70vh] w-full object-cover hover:scale-105 transition-transform duration-300"
                            />

                            <div className="p-5">
                                <h3 className="font-semibold tracking-tight text-xl">
                                    {book.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">by {book.author}</p>
                                <p className="text-muted-foreground mb-4 line-clamp-2">
                                    {book.description}
                                </p>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold">{book.price}</span>
                                    <div className="flex items-center gap-2">
                                        <FiHeart className="text-gray-600 cursor-pointer" />
                                        <Link href={`/books/${book.id}`}>
                                            <button className="bg-gray-900 text-white px-4 py-1.5 text-sm rounded-md hover:bg-gray-800 transition">
                                                View Details
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div >
    )
}

export default FeaturedBooks



