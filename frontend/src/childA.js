import react from 'react';
import ChildA from './childB';
const ChildA=({trail})=>{
    console.log(trail)
    return(
        <div style={{border:"1px solid red",width:"50",height:"50",margin:"10px"}}>
            <h1 style={{color:"red"}}>ChildA</h1>
        
            <ChildB trail={trail}/>
            
        </div>
    )
}
export default ChildA

