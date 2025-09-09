import React from 'react'
import "./herosection.scss"

import { FaPhone } from "react-icons/fa";
const HeroSection = () => {
  return (
    <div className='container-hero'>
        <div className='hero-left'>
            <div className='hero-left-headings'>
               <div><h1>Smart Iot Solutions for a</h1></div>
               <div className='hero-h1'><h1>Sustainable Future</h1></div>
            </div>
            <div className='signature'>
                <div><img src=" https://res.cloudinary.com/dt8emxboh/image/upload/v1745817632/jdnegc2zhketehva8i6n.png" alt="" /></div>
            </div>
            <div class="clearfix"></div>
            <div className='hero-left-sub'>
                <h3>Harness the power of IoT to optimize productivity, enhance</h3>
                <h3>efficiency, and build a greener tomorrow</h3>
            </div>
            <div className='hero-contact'>
                <div className='hero-contact-div'>
                    <FaPhone  style={{
                    display: "inline-block",  
                    transform: "scaleX(-1)",
                    padding:"5px"   
                }}/>
                <button>
                    Contact Us
                </button>
                </div>
            </div>
            
        </div>
        <div className='hero-right'>
            <img src="https://res.cloudinary.com/dt8emxboh/image/upload/v1745821669/bedikrcsckzppju5rfxz.png" alt="" />
        </div>
    </div>
  )
}

export default HeroSection