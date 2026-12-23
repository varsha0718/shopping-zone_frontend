import React from 'react'
import {Link,Outlet,useNavigate, useNavigate } from 'react-router-dom'
function Payment(){
    const navigate = useNavigate();
    return{
        <div>
        {/*<Link to="about">ABOUT</Link>*/}
        <button onClick={() => navigate("about")}>
          About page useNavigate
        </button>
        <h1>Payment</h1>
        <Outlet />
      </div>
    }
}                    

export default Payment


