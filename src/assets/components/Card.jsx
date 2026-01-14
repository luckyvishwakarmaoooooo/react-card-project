import React from 'react'

const Card = (props) => {

  console.log(props.company)
  return (
<>
<div className='div-wrapper'>
 <div className="card">
    
    {/* Top Section */}
    <div className='logo-wrapper'>
   <div className="brand-logo">
  <img src={props.brandImage} alt="company logo" />
</div>
    <div className="save">
      <img className="company-logo" src="../../../public/Images/bookmark-line.png" alt="Amazon logo" />

        <span>Save</span>
      </div>
</div>
    {/* Center Section */}
    <div className="card-center">
      <h3>
        {props.company} <span className="time">{props.datePosted}</span>
      </h3>
      <h2>{props.post}</h2>

      <div className="tags">
        <span className="tag">{props.tag1}</span>
        <span className="tag">{props.tag2}</span>
      </div>
    </div>

    {/* Bottom Section */}
    <div className="card-bottom">
      <div className="rate">
        <p className="price">${props.pay}/hr</p>
        <p className="location">{props.location}</p>
      </div>

      <button className="apply-btn">Apply Now</button>
    </div>

  </div>
</div>
 
</>

     )
}

export default Card
