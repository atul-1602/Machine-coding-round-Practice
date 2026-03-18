import {useState} from 'react'
const StarPattern = ({ count = 5 }) => {
    const [starNumber, setStarNumber]= useState(-1)
    const [starhoverNumber, setStarHoverNumber]= useState(-1)

    const activeNumber = starhoverNumber > -1 ? starhoverNumber : starNumber
    return (
      <div className="container" onMouseLeave={()=>setStarHoverNumber(-1)}>
        {Array.from({ length: count }).map((_, index) => (
          <div 
            key={index} 
            className={`star ${activeNumber >= index ? "active-star" : ""}`} 
            onClick={()=>setStarNumber(index)}
            onMouseEnter={()=>setStarHoverNumber(index)}
          >
            &#9733;
        </div> 
        ))}
      </div>
    );
  };
  
  export default StarPattern;