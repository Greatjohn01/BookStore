import React from 'react'
import PublishBook from '@/components/PublishBook/PublishBook'
import Navbar from '@/components/Homepage/Navbar'
import Footer from '@/components/Homepage/Footer'

const page = () => {
  return (
    <div>
      <Navbar/>
      <PublishBook />
      <Footer/>
    </div>
  )
}
export default page
