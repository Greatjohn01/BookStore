import React from 'react'
import PublishBook from '@/components/PublishBook/PublishBook'
import Navbar from '@/components/Homepage/Navbar'
import Footer from '@/components/Homepage/Footer'

const page = () => {
  return (
    <div>
      <Navbar />
      <div className='bg-gradient-to-br from-blue-200 via-white to-purple-200'>
        <PublishBook />
      </div>
      <Footer />
    </div>
  )
}
export default page
