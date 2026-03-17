import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {addNumber, subtractNumber, multiplyNumber, divisionNumber, modulusNumber, powerNumber} from './Redux/action'

const ProductList = () => {
    const dispatch = useDispatch();
    // addReducer.result can be called we need to use parameter which is state with key of rootReducer 
    const addResult = useSelector((state) => state.add.result);
    const subResult = useSelector((state) => state.subtract.result);
    const mulResult = useSelector((state) => state.multiply.result);
    const divResult = useSelector((state) => state.division.result);
    const modResult = useSelector((state) => state.modulus.result);
    const powResult = useSelector((state) => state.power.result);
  return (
    <div>
        <h2>Add Result: {addResult}</h2>
        <button onClick={() => dispatch(addNumber(5))}>Add</button>
        <h2>Sub Result: {subResult}</h2>
        <button onClick={() => dispatch(subtractNumber(5))}>Subtract</button>
        <h2>Multiply Result: {mulResult}</h2>
        <button onClick={() => dispatch(multiplyNumber(5))}>Multiply</button>
        <h2>Division Result: {divResult}</h2>
        <button onClick={() => dispatch(divisionNumber(5))}>Division</button>
        <h2>Modulus Result: {modResult}</h2>
        {/* 5/12 = 2 remainder */}
        <button onClick={() => dispatch(modulusNumber(5))}>Modulus</button>
        <h2>Power Result: {powResult}</h2>
        <button onClick={() => dispatch(powerNumber(5))}>Power</button>

    </div>
  )
}

export default ProductList