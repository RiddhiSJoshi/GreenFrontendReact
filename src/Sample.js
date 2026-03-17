import React, { useMemo, useRef, useState } from 'react'

function Sample() {

    const inputRef = useRef(null);
    const focusInput = () => {
        // in useRef we are using current as keyword to change the value like in useState we used set keyword.
        inputRef.current.focus();
    };
    const [num, setNum] = useState(0);
    const handleIncrement = () =>{
        setNum(num + 1)
    }
    // Count and double count with useMemo
    const [count, setCount] = useState(0);

    const doubleCount = useMemo(() => {
        return count * 2;
    }, [count])
  return (
    <div>
        {/* useRef */}
        <input type='text' ref={inputRef} placeholder="Type something here..." />
        <button onClick={focusInput}>Focus Input</button>
        <h2>num</h2>
        <button onClick={handleIncrement}>Increment</button>
        {/* useMemo */}
        <h2>Count: {count}</h2>
        <h2>Double: {doubleCount}</h2>
        <button onClick={() => setCount(count + 1)}>Increment double</button>
    </div>
  )
}

export default Sample