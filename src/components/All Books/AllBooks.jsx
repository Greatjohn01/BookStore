'use client'
import React from 'react';
import { useState } from 'react';

const books = [
    {
        title: "The Digital Revolution",
        author: "Amanda Lewis",
        price: "$4.99",
        image: "/images/book1.jpg",
    },
    {
        title: "Modern Programming",
        author: "Ryan Jacobs",
        price: "$2.99",
        image: "/images/book2.jpg",
    },
    {
        title: "Creative Thinking",
        author: "Sophia Lane",
        price: "$3.50",
        image: "/images/book3.jpg",
    },
    {
        title: "Web Development Mastery",
        author: "Chris Stone",
        price: "$3.00",
        image: "/images/book4.jpg",
    },
    {
        title: "The Art of Reading",
        author: "Emma West",
        price: "$2.20",
        image: "/images/book5.jpg",
    },
    {
        title: "Digital Productivity",
        author: "John Green",
        price: "$4.75",
        image: "/images/book6.jpg",
    },
];

const AllBooks = () => {
    const [search, setSearch] = useState('');

    // Filter books based on search query (title or author)
    const filteredBooks = books.filter(
        (book) =>
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-4 md:p-10">
            <h2 className="text-3xl font-bold mb-2">All Books</h2>
            <p className='text-[#64748b]'>Discover our complete collection of books</p>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
                <input
                    type="text"
                    placeholder="Search by title or author"
                    className="w-full md:w-1/2 border border-gray-300 rounded-lg p-2"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="flex flex-wrap gap-2">
                    {['All', 'Technology', 'Coding', 'Education', 'Business'].map((filter) => (
                        <button
                            key={filter}
                            className={`text-sm px-3 py-1 rounded ${filter === 'All'
                                ? 'bg-black text-white'
                                : 'bg-white hover:bg-gray-300 border border-gray-300'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Book Grid */}
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredBooks.map((book, index) => (
                    <div
                        key={index}
                        className="border rounded-xl overflow-hidden shadow hover:shadow-md transition"
                    >
                        <img src={book.image} alt={book.title} className="w-full h-48 object-cover" />

                        <div className="p-4 space-y-2">
                            <h3 className="font-semibold text-lg">{book.title}</h3>
                            <p className="text-sm text-gray-500">{book.author}</p>
                            <p className="text-sm text-gray-700">{book.price}</p>

                            <button className="bg-gray-900 text-white text-sm py-1.5 px-3 rounded hover:bg-gray-700">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllBooks;