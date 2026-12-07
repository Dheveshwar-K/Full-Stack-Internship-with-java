import React, { useEffect } from 'react'
import {useState} from 'react' 
const UserInput = () => { 
    const [Name,SetName]=useState(""); 
    useEffect(()=>{
      console.log("changing",Name); 
    },[Name])
  return (
    <div> 
        <h3>Enter Input :</h3>
        <input type="text"
        value={Name} 
       // onChange={(t)=>{t.target.value}} 
       onChange={(t)=>{SetName(t.target.value)}}
       placeholder='Enter Name'
        /> 
        <p>Welcome {Name}</p>
    </div>
  )
}

export default UserInput 
