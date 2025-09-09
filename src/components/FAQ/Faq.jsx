import React from 'react'
import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from "react-icons/fa"; 
import "./faq.scss" 

const items = [
  {
    title: "What sets Kuppismart apart from other livestock management tools?",
    content: "Kuppismart stands out by offering tailored features and advanced customization options that are typically unavailable in other livestock management platforms"
  },
  {
    title: "What is Kuppismart and how does it work?",
    content: "Kuppismart is an all-in-one platform that streamlines livestock management by providing tools to monitor animal health, track performance, and enhance overall farm productivity"
  },
  {
    title: "What features make Kuppismart stand out?",
    content: "Kuppismart offers powerful features like real-time livestock monitoring, advanced analytics for informed decision-making, and customizable tools to suit different farm needs."
  },
  {
    title: "Can Kuppismart devices be tailored to meet the specific needs of my practice?",
    content: "Absolutely. Kuppismart devices are fully customizable, allowing you to adapt features and settings to match your unique operational requirements and streamline your workflow"
  },
  {
    title: " Is Kuppismart suitable for both small farms and large-scale operations?",
    content: "Yes, Kuppismart is designed to scale effortlessly, offering flexible solutions that cater to the needs of both small family-run farms and large commercial livestock operations"
  },
];
const Faq = () => {
  const [open,setOpen] = useState(null);
  const toggle = (index) => {
      setOpen(open === index? null : index);
  } 
  return (
    <div className="accordion">
        <div>
            <h2>Frequently Asked Questions</h2>
            <h3>(FAQS)</h3>
        </div>
        <div>
            {items.map((item , index) => {
                return( 
                    <div key={index} className='accordion-items'>
                        <button className='accordion-title' onClick={() => toggle(index)}>
                        {item.title}
                        {open === index? <FaChevronUp className='up'/>:<FaChevronDown className='down'/> }
                    </button>
                    {open === index && 
                        <div className='accordion-content'>
                        {item.content}
                    </div>
                    }
                    </div>
            )})}
        </div>
    </div>
  )
}

export default Faq