import React from 'react'
import "./Home.scss"
import HiddenLake from "./Images/HiddenLake.jpeg"
import download from "./Images/download.jpg"
import Header from './Common/Header'
function Home() {
  return (
    <div>
        <Header />
        <h1 className='home'>This is Home page</h1>
        <a href='/dashboardpage'>
            <button>GoTO</button>
        </a>
        <img src={HiddenLake} className='lake' alt='hidden'/>
        <img src={download} className='down' alt='image'/>
    </div>
  )
}

export default Home