import React from 'react'
import Link from 'next/link'

const Ready = () => {
  return (
    <div className="bg-gray-900 text-white py-16 text-center px-4 h-80">
      <h2 className="text-3xl font-bold text-primary-foreground mb-4">
        Ready to Start Reading?
      </h2>
      <p className="text-xl text-primary-foreground/90 mb-8">
        Join thousands of readers who have discovered their favorite books with us.
      </p>

      <Link href={'/allbooks'}>
        <button className="bg-white text-gray-900 font-semibold text-lg px-6 py-2 rounded-md hover:bg-gray-200 transition">
          Shop Now
        </button>
      </Link>

    </div>
  )
}
export default Ready