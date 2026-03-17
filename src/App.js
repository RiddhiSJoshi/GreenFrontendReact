import React from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Signup from './Signup'
import Login from './Login'
import Home from './Home'
import Cart from './Cart'
import Dashboard from './Dashboard'
import ProductList from './ProductList'
import Calculator from './Calculator'
import Mediaquery from './Mediaquery'
import Animation from './Animation'
import Sample from './Sample'
import Parent from './Parent'
import Child from './Child'
import Backendapi from './Backendapi'
import UpdateBackendapi from './UpdateBackendapi'
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Signup/>}/>
          <Route path='/loginpage' element={<Login/>}/>
          <Route path='/cartpage' element={<Cart/>}/>
          <Route path='/dashboardpage' element={<Dashboard/>}/>
          <Route path='/homepage' element={<Home/>}/>
          <Route path='/productlist' element={<ProductList/>}/>
          <Route path='/apiintegrate' element={<Calculator/>}/>
          <Route path='/mediaquery' element={<Mediaquery/>}/>
          <Route path='/animation' element={<Animation/>}/>
          <Route path='/usememo' element={<Sample/>}/>
          <Route path='/parent' element={<Parent/>}/>
          <Route path='/child' element={<Child/>}/>
          <Route path='/backendapi' element={<Backendapi/>}/>
          <Route path='/updatebackendapi' element={<UpdateBackendapi/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
