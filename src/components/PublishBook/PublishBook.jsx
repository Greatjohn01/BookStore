'use client'
import React, { useRef } from 'react'
import { useState } from 'react'
import Link from 'next/link';

const PublishBook = () => {
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        price: "",
        category: "",
        // pages: "",
        // publisher: "",
        // isbn: "",
        publishDate: "",
        imageUrl: "",
        description: "",
    });

    const [imagePreview, setImagePreview] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (e.target.name === "imageUrl") {
            setImagePreview(e.target.value);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setImagePreview(url);
            setFormData({ ...formData, imageUrl: url });
        }
    };

    const handleClear = () => {
        setFormData({
            title: "",
            author: "",
            price: "",
            category: "",
            // pages: "",
            // publisher: "",
            // isbn: "",
            publishDate: "",
            imageUrl: "",
            description: "",
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        //Handle book submission logic here
        console.log(formData);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            {/* text-gray-900 */}
            <h1 className="text-2xl md:text-3xl font-bold text-[#0f172a]">Publish New Book</h1>
            <p className="text-blue-600 mb-6">Add a new book to your store inventory</p>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-sm border rounded-lg p-6 space-y-6"
            >
                <div>
                    <h2 className="text-lg font-semibold text-gray-800 mb-1">+ Book Information</h2>
                    <p className="text-sm text-gray-500 mb-4">Fill in the details for the new book you want to add to the store</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter book title"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Author</label>
                            <input
                                type="text"
                                name="author"
                                value={formData.author}
                                onChange={handleChange}
                                placeholder="Enter author name"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Price</label>
                            <input
                                type="text"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="$10"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="E.g. Technology, Fiction"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* <div>
                            <label className="block text-sm font-medium text-gray-700">Pages</label>
                            <input
                                type="text"
                                name="pages"
                                value={formData.pages}
                                onChange={handleChange}
                                placeholder="Number of pages"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div> */}

                        {/* <div>
                            <label className="block text-sm font-medium text-gray-700">Publisher</label>
                            <input
                                type="text"
                                name="publisher"
                                value={formData.publisher}
                                onChange={handleChange}
                                placeholder="Publisher name"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div> */}

                        {/* <div>
                            <label className="block text-sm font-medium text-gray-700">ISBN</label>
                            <input
                                type="text"
                                name="isbn"
                                value={formData.isbn}
                                onChange={handleChange}
                                placeholder="ISBN number"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div> */}

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Publish Date</label>
                            <input

                                name="publishDate"
                                value={formData.publishDate}
                                onChange={handleChange}
                                placeholder="2024"
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>


                        <div>
                            <label className="block text-sm font-medium text-gray-700">Book Cover Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                ref={fileInputRef}
                                className="hidden"
                            />
                            <div className="relative mt-1 w-full">
                                {imagePreview && (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="absolute left-2 top-1/2 transform -translate-y-1/2 h-8 w-8 object-cover rounded"
                                    />
                                )}
                                <input
                                    type="text"
                                    name="imageUrl"
                                    value={formData.imageUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com/book.jpg"
                                    className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    style={{ paddingLeft: imagePreview ? '3rem' : undefined }}
                                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                                    readOnly // Prevent manual typing if you want only file selection
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                placeholder="Enter book description..."
                                className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3">
                    <button
                        type="submit"
                        className="bg-gray-900 text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
                    >
                        + Add Book
                    </button>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="border border-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-100 transition"
                    >
                        Clear Form
                    </button>
                </div>
            </form>

            <div className='max-w-6xl mx-auto py-10'>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Bulk Import */}
                    <div className="bg-white border rounded-xl shadow-sm p-6 text-center hover:shadow-md transition">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Bulk Import
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">
                            Import multiple books from CSV
                        </p>
                        <button className="w-full py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-800 hover:bg-gray-100 transition">
                            Import CSV
                        </button>
                    </div>

                    {/* Manage Inventory */}
                    <div className="bg-white border rounded-xl shadow-sm p-6 text-center hover:shadow-md transition">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Manage Inventory
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">
                            View and edit existing books
                        </p>

                        <Link href={'/allbooks'}>
                            <button className="w-full py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-800 hover:bg-gray-100 transition">View All Books</button>
                        </Link>

                    </div>

                    {/* Sales Analytics */}
                    <div className="bg-white border rounded-xl shadow-sm p-6 text-center hover:shadow-md transition">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Sales Analytics
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">
                            View sales reports and trends
                        </p>
                        <button className="w-full py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-800 hover:bg-gray-100 transition">
                            View Reports
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};
export default PublishBook;






