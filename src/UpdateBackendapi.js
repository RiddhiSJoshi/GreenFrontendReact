import React, {useState} from 'react'

function UpdateBackendapi() {
     // Update API
  const [prodid, setProdid] = useState()
  const updateProduct = async (productId, updateProductData) =>{
    try{
      const response = await fetch(`http://127.0.0.1:5000/update/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateProductData),
      });
      if(!response.ok){
        throw new Error('Failed to update product');
      }
      const result = await response.json();
      console.log(result)
      
    } catch(error){
      console.error('Error Updating the Product', error.message);
    }
  };
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target)
    const updateProductData = {
        productname: formData.get('productname'),
        productamount: formData.get('productamount')
    }
    await updateProduct(prodid, updateProductData);
  }
  // Delete API
  const deleteProduct = async (e) => {
    e.preventDefault();
    try{
      const response = await fetch(`http://127.0.0.1:5000/delete/${prodid}`, {
        method: 'DELETE'
      })
      if(!response.ok){
        throw new Error('Failed to delete the project') 
      }
      const result = await response.json();
      console.log(result)
    }catch(error){
      console.error("Error deleting the product", error.message)
    }
  };

  return (
    <div>
         <form onSubmit={handleUpdateSubmit}>
            <input type='text' placeholder='Product id' value={prodid} onChange={(e) => setProdid(e.target.value)}/> <br/>
            <label>Product Name</label><br/>
            <input type="text" name='productname' placeholder="Enter the Product Name"/><br/>
            <label>Product Amount</label><br/>
            <input type= "number" name='productamount' placeholder = "Enter the amount"/><br/>
            <button>Submit</button>
        </form>
        <br/>
         <form onSubmit={deleteProduct}>
            <input type='text' placeholder='Product id' value={prodid} onChange={(e) => setProdid(e.target.value)}/> <br/>
            <button>Submit</button>
        </form>
         {/* {data.map((datas) =>(
          <>
          <h1>{datas.productname}</h1>
          <h1>{datas.productamount}</h1>
          </>
        ))} */}
       
    </div>
  )
}

export default UpdateBackendapi