import React, { useState} from 'react'
import { useNavigate } from 'react-router-dom'
import "./Dashboard.scss"
function Dashboard() {
  // we need to useState some value then handleNavigate will work opposite of that.
   const [sidebar, setSidebar] = useState(false)
   const handleNavigate = () => {
    setSidebar(!sidebar)
   }
  //  It is for useNavigate hook for redirecting to another page.
   const navigate = useNavigate()
   const Goto = () => {
    navigate('/homepage')
   }
   //  Spread operator
   let original = ['Hello', 'world']
   console.log("original", original)
   let copy = [...original, "Welcome"]
   console.log("copy", copy)
   let users = {
    "Name": "Green",
    "Stack": "Frontend",
    "Batch": "Evening"
   }

  return (
    <div >
        <h1 className='dashboard'>This is Dashboard page</h1>
        <h2>{users.Name}, {users.Batch}</h2>
        <div className={sidebar ? "showbar" : "hidebar"}>
          <h2>Home</h2>
          <h2>Cart</h2>
          <h2>Dashboard</h2>
          <h2>Login</h2>
          <h2>SignUp</h2>
        </div>
         {/* useNavigate hook in react */}
        <button onClick={Goto}>Go</button><br/>
        {/* Side bar in dashboard with ternary operator */}
        <button onClick={handleNavigate}>Navigate side bar</button>
        <a href='/cartpage'>
            <button>GoTO</button>
        </a>
        
    </div>
  )
}

export default Dashboard