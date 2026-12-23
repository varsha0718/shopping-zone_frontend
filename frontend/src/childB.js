import React from "react";
const ChildB=({trail})=>{
    return(
        <div style={{border:'3px solid yellow',margin:'90px'}}>
            <h1>ChildB</h1>
            <p>Name:{trail.name}</p>
            <p>roll:{trail.roll}</p>
            <p>dept:{trail.dept}</p>
            
        
        </div>
    )
}
export default ChildB 