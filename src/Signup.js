// import React, { useState } from 'react'
import "./Signup.scss"
// function Signup() {
//   const [num1, setNum1] = useState(5)
//   const [num2, setNum2] = useState(5)
//   const [total, setTotal] = useState(0)

//   const [num, setNum] = useState(0)
//   const handleIncrement = () => {
//     setNum(num + 1)
//   }
//   const handleDecrement = () => {
//     setNum(num - 1)
//   }
//   const handleAdd = () => {
//     setTotal(num1 + num2)
//   }
//   const handleSub = () => {
//     setTotal(num1 - num2)
//   }
//   const handleMul = () => {
//     setTotal(num1 * num2)
//   }
//   const handleDiv = () => {
//     setTotal(num1 / num2)
//   }
//   const handleMod = () => {
//     setTotal(num1 % num2)
//   }
//   return (
//     <div>
//         <h1 className='Signup'>This is Signup page</h1>
//         <h2>First Number is {num1}</h2>
//         <h2>Second Numer is {num2}</h2>
//         <button onClick={handleAdd}>+</button>
//         <button onClick={handleSub}>-</button>
//         <button onClick={handleMul}>*</button>
//         <button onClick={handleDiv}>/</button>
//         <button onClick={handleMod}>%</button>
//         <h2>Total is {total}</h2>

//         <button onClick={handleIncrement}>+</button>
//         <h2>{num}</h2>
//         <button onClick={handleDecrement}>-</button>
//         <a href='/loginpage'>
//             <button>GoTO</button>
//         </a>
        
//         </div>
//   )
// }

// export default Signup

// import React, { useState } from 'react'

// function Signup() {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [firstname, setFirstname] = useState('')
//   const [lastname, setLastname] = useState('')
//   const handleInput = () =>{
//     if(firstname == '' || lastname == '' || username == '' || password == ''){
//       alert("Please fill all the details!")
//     }else{
//       alert("Signup success!")
//       localStorage.setItem("user", username)
//       localStorage.setItem("pass", password)
      
//     }
//   }
//   return (
//     <div>
//       <h2>This is Signup page</h2>
//       <input type='text' placeholder='Enter your user name ' value={username} onChange={(e) => setUsername(e.target.value)}/><br/>
//       <input type='password' placeholder='Enter your password' value={password} onChange={(event) => setPassword(event.target.value)}/><br/>
//       <input type='text' placeholder='Enter your first name' value={firstname} onChange={(event) => setFirstname(event.target.value)}/><br/>
//       <input type='text' placeholder='Enter your last name' value={lastname} onChange={(e) => setLastname(e.target.value)}/><br/>
//       <a href='/loginpage' >
//         <button onClick={handleInput}>Signup</button><br/>
//       </a>
//     </div>
//   )
// }

// export default Signup

import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

function Signup() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const handleInput = (e) =>{
    e.preventDefault()
    if(firstname == '' || lastname == '' || username == '' || password == ''){
      toast.error("Please fill all the details!")
    }else{
      toast.success("Signup success!")
      localStorage.setItem("user", username)
      localStorage.setItem("pass", password)

      setTimeout(() => {
        window.location.href = '/loginpage'
      }, 3000);
      
    }
  }
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };
  useEffect(() => {
    toast.success('Signup success')
  }, [])
  // Dependency array
    return (
      <div>
        <form className='wrap' onSubmit={handleInput}>
        <input type='text' placeholder='Enter your user name ' value={username} onChange={(e) => setUsername(e.target.value)}/><br/>
        <input type='password' placeholder='Enter your password' value={password} onChange={(event) => setPassword(event.target.value)}/><br/>
        <input type='text' placeholder='Enter your first name' value={firstname} onChange={(event) => setFirstname(event.target.value)}/><br/>
        <input type='text' placeholder='Enter your last name' value={lastname} onChange={(e) => setLastname(e.target.value)}/><br/>
        <button type='submit'>Signup</button>
        <ToastContainer />
        <Slider {...settings}>
        <div>
          <h3>1</h3>
        </div>
        <div>
          <h3>2</h3>
        </div>
        <div>
          <h3>3</h3>
        </div>
        <div>
          <h3>4</h3>
        </div>
        <div>
          <h3>5</h3>
        </div>
        <div>
          <h3>6</h3>
        </div>
      </Slider>
        </form>
      </div>
  )
}

export default Signup