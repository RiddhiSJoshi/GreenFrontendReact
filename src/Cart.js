import React, { useState } from 'react'
import "./Cart.scss"
function Cart() {
  // const [data, setData] = useState(false)
  const [data, setData] = useState()
  const [modes, setModes] = useState()
  //  this function changes to true or false based on button click
  const handleChange = () => {
    setData(!data)
  }
  const handleModes = () => {
    setData(modes)
  }
  return (
    // here darkmode is one class name and lightmode is another one.
    //  we can use any other color for modes other than white or black
    <div className={modes ? "Darkmode" : "Lightmode"}>
        <h1>This is Cart page</h1>
        <h3>{data ? "Logged In" : "Not Logged In"}</h3>
        <button onClick={handleChange}>Change</button>
        <button onClick={handleModes}>Change Modes</button>
        <a href='/loginpage'>
            <button>GoTO</button>
        </a>
    </div>
  )
}

export default Cart
