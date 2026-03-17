import React, { useState, useEffect } from 'react'

function Backendapi() {
    const [productname, setProductName] = useState('')
    const [productamount, setProductAmount] = useState(0)
    const handleSubmit = async (e) =>{
      e.preventDefault();
      const data = {
        productname: productname,
        productamount: productamount
      };
      // POST API
      const requestOptions = {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify(data)
      };
      try{
        const response = await fetch('http://127.0.0.1:5000/addpro', requestOptions)
        if(!response.ok){
          throw new Error("Failed to add product");
        }
      } catch(error){
        console.log("Error adding product: ", error.message)
      }
    }
    const [data, setData] = useState([])
    useEffect(() => {
      fetch("http://127.0.0.1:5000/getpro")
      // To check status code and get response in JSON
      .then(response =>{
        if(!response.ok){
          throw new Error('Network response was not ok')
        }
        return response.json();
      })
      // To store response in another variable
      .then(answer =>{
        console.log(answer)
        setData(answer)
      })
      .catch(error =>{
        console.error("There has been problem with your fetch operation", error)
      })
    }, [] // Dependency array
  )
 

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>Product Name</label><br/>
            <input type="text" placeholder="Enter the Product Name" value={productname} onChange={(e) => setProductName(e.target.value)}/><br/>
            <label>Product Amount</label><br/>
            <input type= "number" placeholder = "Enter the amount" value={productamount} onChange={(e) => setProductAmount(e.target.value)}/><br/>
            <button>Submit</button>
        </form>
        {data.map((datas) =>(
          <ul key={datas._id}>
          <li>{datas.productname}</li>
          <li>{datas.productamount}</li>
          </ul>
        ))}
       
    </div>
  )
}

export default Backendapi