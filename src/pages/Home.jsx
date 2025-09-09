import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import HeroSection from '../components/Hero/HeroSection'
import Solutions from '../components/Solutions/Solutions'
import Innovative from '../components/Innovative/Innovative'
import Faq from '../components/FAQ/Faq'

const Home = () => {
  return (
    <div>
        <div><Navbar/></div>
        <div><HeroSection/></div>
        <div><Solutions/></div>
        <div><Innovative/></div>
        <div><Faq/></div>
    </div>
  )
}

export default Home