import React from 'react'
import Navbar from '@/components/Homepage/Navbar'
import Hero from '@/components/Homepage/Hero'
import FeaturedBooks from '@/components/Homepage/FeaturedBooks'
import Ready from '@/components/Homepage/Ready'
import Footer from '@/components/Homepage/Footer'

const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <FeaturedBooks />
      <Ready />
      <Footer />
    </div>
  )
}
export default page
