import React, { useEffect, useState } from 'react'

function Calculator() {
    // Created a data variable to store the data from fetch in .then
    const [data, setData] = useState([])
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('')

    // To send data as JSON format with async
    const handleSubmit = async (e) => {
        e.preventDefault();
        // To sent data as JSON format to the frontend.
        const data = {
            name: name,
            description: description,
            price: price,
            category: category
        };

        // Post API based on postman
        const requestOptions = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        };
        try{
            const response = await fetch('https://dummyjson.com/products/add', requestOptions);
            if(!response.ok){
                throw new Error('Failed to add product!');
            }
            console.log("Product added successfully!");
        } catch (error){
            console.error('Error adding product: ', error.message);
        }
    };
    useEffect(() =>{
        // This  is fetch URL of the website for GET API
        fetch('https://api.github.com/users/hacktivist123')
        // this one checks the response status whether it is from 200-299 or not.
        .then(response => {
            if(!response.ok){
                throw new Error('Network response was not ok.')
            }
            // It return the response in json format.
            return response.json();
        })
        //  answer is just variable like response. It stores the data in answer.
        .then(answer => {
            console.log(answer, "dataaaaas");
            setData(answer)
        })
        // To catch the error
        .catch(error => {
            console.error('There has been a problem with your fetch operation: ', error);
        })
    }, [] // Dependency array which does not allow to trigger automatically more than 5 times.
)
    // Update API
    const [updateStatus, setUpdateStatus] = useState(null)
    const [pid, setPid] = useState()
    const updateProduct = async (productId, updatedProductData) =>{
        try{
            const response = await fetch(`https://dummyjson.com/products/${productId}`, {

                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedProductData),
        });
            if(!response.ok) {
                throw new Error('Failed to update product');
      }

        const result = await response.json();
        setUpdateStatus(result.message); 
        } catch(error) {
        console.error('Error updating product:', error.message);
        setUpdateStatus('Error: ' + error.message);
        }

    };
    const handleUpdSubmit = async (e) =>{
        e.preventDefault();
        const formData = new FormData(e.target)
        const updatedProductData = {
            title: formData.get('title'),
            price: parseFloat(formData.get('price')),
            stock: parseInt(formData.get('stock')),
            rating: parseFloat(formData.get('rating')),
            description: formData.get('description'),
            brand: formData.get('brand'),
            category: formData.get('category'),
        }
        // await updateProduct(1, updatedProductData);
        // pid is the enpoint of the url.
        // product id is taken as input and is stored in the variable pid because it keeps changing.
        await updateProduct(pid, updatedProductData); 
}
    
  return (
    <div>
        {/* Post API */}
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit}>
            <input type='text' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} /> <br/>
            <textarea placeholder='Description' value={description} onChange={(e) => setDescription(e.target.value)} /> <br/>
            <input type='number' placeholder='Price' value={price} onChange={(e) => setPrice(e.target.value)} /> <br/>
            <input type='text' placeholder='Category' value={category} onChange={(e) => setCategory(e.target.value)} /> <br/>
            <button type='submit'>Add Product</button>
        </form>
        {/* Update API */}
        <h2>Update Product</h2>
        <form onSubmit={handleUpdSubmit}>
            <input type='text' placeholder='Product id' value={pid} onChange={(e) => setPid(e.target.value)}/> <br/>
            <input type='text'  name="title" placeholder='Title' /> <br/>
            <input type='number' name='price' placeholder='Price' /> <br/>
            <input type='number' name='stock' placeholder='Stock' /> <br/>
            <input type='number' name='rating' placeholder='Rating' /> <br/>
            <textarea name='description' placeholder='Description' /> <br/>
            <input type='text'  name='brand' placeholder='Brand'  /> <br/>
            <input type='text' name='category' placeholder='Category' /> <br/>
            <button type='submit'>Product</button>
        </form>

    </div>
  )
}

export default Calculator