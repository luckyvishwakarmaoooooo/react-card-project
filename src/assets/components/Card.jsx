import React from 'react'

const Card = () => {
  return (
<>
  <div className="card">
    
    {/* Top Section */}
    <div className="card-top">
        <img src="data:image/jpeg;base64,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" alt="Save job" />

      <div className="save">
      <img className="company-logo" src="../../../public/Images/bookmark-line.png" alt="Amazon logo" />

        <span>Save</span>
      </div>
    </div>

    {/* Center Section */}
    <div className="card-center">
      <h3>
        Amazon <span className="time">5 days ago</span>
      </h3>

      <h2>Senior UI/UX Designer</h2>

      <div className="tags">
        <span className="tag">Part Time</span>
        <span className="tag">Senior Level</span>
      </div>
    </div>

    {/* Bottom Section */}
    <div className="card-bottom">
      <div className="rate">
        <p className="price">$120/hr</p>
        <p className="location">Mumbai, India</p>
      </div>

      <button className="apply-btn">Apply Now</button>
    </div>

  </div>
</>

     )
}

export default Card
