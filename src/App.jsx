import React from 'react'
import Card from './assets/components/Card'



const App = () => {

  const jobOpenings = [
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    post: "Junior UI/UX Designer",
    datePosted: "5 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    post: "Senior UI/UX Designer",
    datePosted: "2 weeks ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Cupertino, USA"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png",
    companyName: "Meta",
    post: "Product Designer",
    datePosted: "1 week ago",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: 60,
    location: "Remote"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    post: "UI Designer",
    datePosted: "10 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 40,
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    post: "Senior UX Researcher",
    datePosted: "3 weeks ago",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: 85,
    location: "Los Gatos, USA"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    post: "UX Designer",
    datePosted: "4 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Redmond, USA"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    companyName: "Tesla",
    post: "Senior Product Designer",
    datePosted: "2 months ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 75,
    location: "Austin, USA"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg",
    companyName: "NVIDIA",
    post: "Junior UI Designer",
    datePosted: "6 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 50,
    location: "Pune, India"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg",
    companyName: "Adobe",
    post: "UX Engineer",
    datePosted: "10 weeks ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 58,
    location: "Noida, India"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    companyName: "IBM",
    post: "Associate UI/UX Designer",
    datePosted: "1 month ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 42,
    location: "Kolkata, India"
  }
];




  return (
    <div>
      {jobOpenings.map(function (ele) {
        return <Card 
        company={ele.companyName} 
        post={ele.post} 
        brandImage={ele.brandlogo} 
        datePosted={ele.datePosted} 
        pay = {ele.pay}
        location = {ele.location}
        tag1 = {ele.tag1}
        tag2 = {ele.tag2}
        />
      })}
    </div>
  )
}

export default App
