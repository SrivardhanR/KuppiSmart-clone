import React from 'react'
import "./solutions.scss"
const Solutions = () => {
  return (
    <div className='solutions-container'>
        <div className='solutions-t'>
            <h2>Our Mission</h2>
        </div>
        <div className='solution-i'>
            <div className='solution-items'>
                <div ><img src="https://res.cloudinary.com/dt8emxboh/image/upload/v1745390075/uv9myl2jb8j2vve07nej.png" alt="" /></div>
                <div><h3>100+ clients using smart IoT solutions</h3></div>
            </div>
            <div className='solution-items'>
                <div><img src="https://res.cloudinary.com/dt8emxboh/image/upload/v1745390260/a2wo3jh4ckuwnodblxtq.png" alt="" /></div>
                <div><h3>25% increase in productivity</h3></div>
            </div>
            <div className='solution-items'>
                <div><img src="https://res.cloudinary.com/dt8emxboh/image/upload/v1745390318/nmj2ipp107bkdgglf6oa.png" alt="" /></div>
                <div className='solutions-itmes-h'>
                <h3>Natural resource and water waste</h3>
                <h3>slashed by 40%</h3>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Solutions