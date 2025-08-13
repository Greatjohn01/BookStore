import React from 'react';
import Link from 'next/link';

const books = [
  {
    id: 1,
    title: "The Digital Revolution",
    author: "Sarah Johnson",
    rating: "★★★★☆",
    reviews: 127,
    description:
      "A comprehensive guide to understanding our digital world and how technology is reshaping every aspect of our lives.",
    formats: [
      { name: "Paperback", price: "$24.99" },
      { name: "Hardcover", price: "$34.99" },
      { name: "eBook", price: "$12.99" },
    ],
    about:
      "In The Digital Revolution, Sarah Johnson takes readers on an enlightening journey...",
    details: [
      { label: "Pages", value: "342" },
      { label: "Language", value: "English" },
      { label: "Publisher", value: "Tech Publications" },
      { label: "ISBN", value: "978-0123456789" },
      { label: "Published", value: "2024" },
    ],
    price: "$24.99",
    image: "/Images/gurus.jpeg",
  },

  {
    id: 2,
    title: "Modern Programming",
    author: "Alex Chen",
    rating: "★★★★☆",
    reviews: 127,
    description:
      "A comprehensive guide to understanding our digital world and how technology is reshaping every aspect of our lives. This book explores the latest trends, challenges, and opportunities in the digital age.",
    formats: [
      { name: "Paperback", price: "$24.99" },
      { name: "Hardcover", price: "$34.99" },
      { name: "eBook", price: "$12.99" },
    ],
    about:
      "In The Digital Revolution, Sarah Johnson takes readers on an enlightening journey...",
    details: [
      { label: "Pages", value: "342" },
      { label: "Language", value: "English" },
      { label: "Publisher", value: "Tech Publications" },
      { label: "ISBN", value: "978-0123456789" },
      { label: "Published", value: "2024" },
    ],
    price: "$24.99",
    image: "/Images/codes.jpeg",
  },

  {
    id: 3,
    title: "Creative Thinking",
    author: "Maria Garcia",
    rating: "★★★★☆",
    reviews: 127,
    description:
      "A comprehensive guide to understanding our digital world and how technology is reshaping every aspect of our lives.",
    formats: [
      { name: "Paperback", price: "$24.99" },
      { name: "Hardcover", price: "$34.99" },
      { name: "eBook", price: "$12.99" },
    ],
    about:
      "In The Digital Revolution, Sarah Johnson takes readers on an enlightening journey...",
    details: [
      { label: "Pages", value: "342" },
      { label: "Language", value: "English" },
      { label: "Publisher", value: "Tech Publications" },
      { label: "ISBN", value: "978-0123456789" },
      { label: "Published", value: "2024" },
    ],
    price: "$24.99",
    image: "/Images/developer.jpeg",
  },


  // Add other books here
];

export default function Page({ params }) {
  const book = books.find((b) => b.id.toString() === params.id);

  if (!book) {
    return <div className="text-center py-10">Book not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <div className="mb-4">
        <Link href={'/allbooks'}>
          <div className="text-sm text-blue-700 hover:underline">← Back to Books</div>
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src={book.image}
            alt={book.title}
            className="w-full rounded-lg shadow-md object-cover"
          />
        </div>

        {/* Info */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {book.title}
            </h1>
            <p className="text-gray-700">by {book.author}</p>
            <div className="text-yellow-500 text-sm">
              {book.rating} ({book.reviews} reviews)
            </div>
          </div>

          <p className="text-gray-700">{book.description}</p>

          <div>
            <h3 className="font-semibold mb-2">Choose Format</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {book.formats.map((format, i) => (
                <button
                  key={i}
                  className="border rounded px-4 py-2 hover:bg-gray-100"
                >
                  {format.name} {format.price}
                </button>
              ))}
            </div>
          </div>

          <div className="text-2xl font-bold">{book.price}</div>

          <div className="flex gap-4">
            <button className="bg-blue-900 text-white px-6 py-3 rounded hover:bg-blue-800 transition">
              Buy Now
            </button>
            <button className="border border-gray-300 px-6 py-3 rounded hover:bg-gray-100 transition">
              Add to Cart
            </button>
          </div>

          <div className="border rounded p-4">
            <h4 className="font-semibold mb-2">About This Book</h4>
            <p className="text-gray-700 text-sm">{book.about}</p>
          </div>

          <div className="border rounded p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-sm text-gray-700">
            {book.details.map((detail, i) => (
              <div key={i}>
                <p className="font-semibold">{detail.label}</p>
                <p>{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


