import React from 'react'
import AllBooks from '@/components/All Books/AllBooks'
import Navbar from '@/components/Homepage/Navbar'
import Footer from '@/components/Homepage/Footer'

const page = () => {
  return (
    <div>
      <Navbar />
      <AllBooks />
      <Footer/>
    </div>
  )
}
export default page
