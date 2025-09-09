import React from 'react'
import "./navbar.scss"
const Navbar = () => {
  return (
    <div className='container'>
        <div className='left'>
            <img src="https://res.cloudinary.com/dt8emxboh/image/upload/v1745313653/gyjkjrbk5q1kw7xnfwzr.png" alt="" />
            
        </div>
        <div className='right'>
            <button>Services</button>
            <button>FAQ's</button>
            <button>Contact Us</button>
        </div>
    </div>
  )
}

export default Navbar