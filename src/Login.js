// import React from 'react'
// import "./Login.scss"
// import Header from './Common/Header'
// import { MdHomeFilled } from "react-icons/md";
// import { IoMdCart } from "react-icons/io";
// function Login() {
//   return (
//     <div>
//       <Header />
//        <IoMdCart className='carticon'/>
//         <h1 className='login'>This is Login page</h1>
//         <a href='/homepage'>
//             <button>GoTO</button>
//         </a>
//       <MdHomeFilled />
//     </div>
//   )
// }

// export default Login

import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [oldUsername, setOldusername] = useState(localStorage.getItem("user"))
  const [oldPassword, setOldpassword] = useState(localStorage.getItem("pass"))
  const handleValidation = (e) => {
    e.preventDefault()
    if(oldUsername == username && oldPassword == password){
      toast.success("Login Successful!")

      setTimeout(() => {
        window.location.href = '/homepage'
      }, 3000);
    }else{
      toast.error("Please fill all the details correctly!")
    }
  }
  return (
    // <div>
    //   <input type='text' placeholder='Enter your user name' value={username} onChange={(e) => setUsername(e.target.value)}/><br/>
    //   <input type='password' placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)} /><br/>
    //   <a href='/homepage'>
    //   <button onClick={handleValidation}>Login</button>
    //   </a>
    // </div>
    <div>
      <form onSubmit={handleValidation}>
      <input type='text' placeholder='Enter your user name' value={username} onChange={(e) => setUsername(e.target.value)}/><br/>
      <input type='password' placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)} /><br/>
      <button type='submit'>Login</button>
      <ToastContainer />
      </form>
    </div>
  )
}

export default Login