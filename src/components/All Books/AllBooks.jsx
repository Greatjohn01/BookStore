'use client'
import React from 'react';
import { useState } from 'react';

export const books = [
    {
        id: 1,
        title: "The Digital Revolution",
        author: "Amanda Lewis",
        description:"A comprehensive guide to understanding our digital world",
        price: "$4.99",
        image: "/Images/gurus.jpeg",
        category: "Technology"
    },
    {
        id: 2,
        title: "Modern Programming",
        author: "Ryan Jacobs",
        description:"Master the art of modern software development",
        price: "$2.99",
        image: "/Images/codes.jpeg",
        category: "Coding"
    },
    {
        id: 3,
        title: "Creative Thinking",
        author: "Sophia Lane",
        description:"Unlock your creative potential with proven techniques",
        price: "$3.50",
        image: "/Images/developer.jpeg",
        category: "Education"
    },
    {
        id: 4,
        title: "Web Development Mastery",
        author: "Chris Stone",
        description:"Complete guide to modern web development",
        price: "$3.00",
        image: "/Images/desktop-laptop.jpeg",
        category: ["Technology", "Coding"]
    },
    {
        id: 5,
        title: "The Art of Reading",
        author: "Emma West",
        description:"Enhance your reading skills and comprehension",
        price: "$2.20",
        image: "/Images/code-art.jpeg",
        category: ["Business", "Coding","Technology"]
    },
    {
        id: 6,
        title: "Digital Productivity",
        author: "John Green",
        description:"Maximize efficiency in the digital age",
        price: "$4.75",
        image: "/Images/glowing-laptop.jpeg",
        category: ["Education", "Business"]
    },

    {
        id: 7,
        title: "Zero To Unicorn",
        author: "Raj Patel",
        description:"A step-by-step guide to startup success",
        price: "$4.99",
        image: "/Images/zero.jpg",
        category: ["Business", "Education"]
    },
    {
        id: 8,
        title: "Scaling Mindsets",
        author: "Fiona Delgado",
        description:"Growing teams and businesses with a growth culture",
        price: "$2.99",
        image: "/Images/scaling-mindsets.jpg",
        category: ["Education", "Business", "Technology"]
    },
    {
        id: 9,
        title: "Inspired Minds",
        author: "Henry Corbett",
        description:"How students think, learn, and grow",
        price: "$3.50",
        image: "/Images/inspired.jpg",
        category: ["Education", "Business"]
    },
    {
        id: 10,
        title: "Clean Codecraft",
        author: "Aisha Lin",
        description:"A modern guide to writting elegant, maintainable software",
        price: "$3.00",
        image: "/Images/codecraft.jpg",
        category: ["Coding", "Technology"]
    },
    {
        id: 11,
        title: "Cognito",
        author: "Ben Bentley",
        description:"A guide to acquiring knowledge",
        price: "$2.20",
        image: "/Images/cognito.jpg",
        category: ["Education"]
    },
    {
        id: 12,
        title: "The Cognizant Mind",
        author: "John Uko",
        description:"An overview of we cannot come and kill ourselves",
        price: "$4.75",
        image: "/Images/cognizant-mind.jpg",
        category: ["Education", "Business"]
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
        <div className="p-4 md:p-10 bg-purple-100">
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

                {/* <div className="flex flex-wrap gap-2">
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
                 */}

                <div className="flex flex-wrap gap-2">
                    <div>
                        <button className="text-sm px-3 py-1 rounded bg-black text-white">All</button>
                    </div>

                    <div>
                        <button className="text-sm px-3 py-1 rounded bg-white hover:bg-gray-300 border border-gray-300">Technology</button>
                    </div>
                    <div>
                        <button className="text-sm px-3 py-1 rounded bg-white hover:bg-gray-300 border border-gray-300">Coding</button>
                    </div>
                    <div>
                        <button className="text-sm px-3 py-1 rounded bg-white hover:bg-gray-300 border border-gray-300">Education</button>
                    </div>
                    <div>
                        <button className="text-sm px-3 py-1 rounded bg-white hover:bg-gray-300 border border-gray-300">Business</button>
                    </div>
                </div>




            </div>

            {/* Book Grid */}
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredBooks.map((book, index) => (
                    <div
                        key={index}
                        className="border rounded-xl overflow-hidden shadow hover:shadow-md transition"
                    >
                        <img src={book.image} alt={book.title} className="w-full h-90 object-cover" />

                        <div className="p-4 space-y-2">
                            <h3 className="font-semibold text-lg">{book.title}</h3>
                            <p className="text-sm text-gray-500">{book.author}</p>
                            <p className="text-sm text-gray-500">{book.description}</p>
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