import React from 'react'

const Crash = () => {
    throw new Error("database password is wrong") 
    return <h1>This will never render</h1>; 
}

export default Crash  
