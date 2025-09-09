import React from 'react'
import "./inovative.scss";
const solutions = [
  {
    title: 'Smart IoT Solutions for Efficient Sewage Water Treatment',
    image: 'https://res.cloudinary.com/dt8emxboh/image/upload/v1745478651/oqyhv2pvlroflh3edwgd.png', 
  },
  {
    title: 'IoT Smart Solutions for Shrimp & Aqua Farming',
    image: 'https://res.cloudinary.com/dt8emxboh/image/upload/v1745478678/ruwtugotkon8kjtchlvo.png',
  },
  {
    title: 'IoT-Powered Smart Solutions for Efficient Poultry Farming',
    image: 'https://res.cloudinary.com/dt8emxboh/image/upload/v1745478702/yvwebnxcerpfgljd8zta.png',
  },
  {
    title: 'IoT Smart Solutions for Hydroponic & Controlled Farming',
    image: 'https://res.cloudinary.com/dt8emxboh/image/upload/v1745478722/pu2gnvaypdmgwcvsgrt8.png',
  },
  {
    title: 'IoT-Driven Smart Automation for Industrial Efficiency',
    image: 'https://res.cloudinary.com/dt8emxboh/image/upload/v1745478751/awg4pbdv03ulbmwabn6x.png',
  },
];

const Innovative = () => {
  return (
    <div className="iot-solutions">
      <h2 className="iot-title">Innovative Solutions We Offer</h2>
      <div className="iot-grid">
        {solutions.map((solution, index) => (
          <div className="iot-card" key={index}>
            <div className="iot-image" style={{ backgroundImage: `url(${solution.image})` }}>
                <p className="iot-label">{solution.title}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="iot-footer">
        <div className='iot-heading'>
            <h3>Custom IoT Solutions for Your Business</h3>
        </div>
        <div>
            <img src="https://res.cloudinary.com/dt8emxboh/image/upload/v1745481390/d3kqsex1ajnbsp5km0w3.png" alt="" />
        </div>
      </div>
    </div>
  );

}

export default Innovative