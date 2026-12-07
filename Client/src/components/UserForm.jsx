import userSchema from '@/lib/userSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form' 

const UserForm = ({addOn}) => { 
     const {
    register,
    handleSubmit,
    reset,
    formState: { errors }, 
  } =useForm({resolver:zodResolver(userSchema)}) 

const submit=(data)=>{
    console.log("FORM SUBMITTED:", data); 
    addOn(data); 
    reset(); 
}

  return (
    
    <div className='m-20 h-100 mt-10 p-7 bg-slate-100 rounded-xl border border-slate-300'> 
    <div className=' text-2xl mx-auto font-bold rounded-full mt-10 p-2 border border-slate-300 bg-white text-slate-800'>
      Patient Registration Form </div>
        <form onSubmit={handleSubmit(submit)}>
           <h1>Name : <input className="bg-white rounded-lg m-1 border border-slate-300" {...register("name")} placeholder="  Enter Patient Name... "/> </h1>
            <h1>Email : <input className="bg-white rounded-lg m-1 border-2 border-slate-300" {...register("email")} placeholder="  Enter Email... "/> 
            <p>{errors.email?.message}</p> </h1> 
            <h1>Age : <input className="bg-white rounded-lg m-1 border border-slate-300" {...register("age")} placeholder="    Enter Age... "/> 
            <p>{errors.age?.message}</p></h1>
            <h1>
              Department : 
            <select className="bg-white m-1 border border-slate-300 rounder-xl"{...register("course")}>
                <option>IT</option>
                <option>CSE</option>
                <option>CSBS</option> 
                <option>ECE</option>
                <option>AIDS</option>
                <option>AIML</option>
                <option>MECH</option>
            </select>
            <p>{errors.course?.message}</p> 
            </h1>
            <button type="submit" className="bg-teal-600 text-white m-1 border border-teal-700 rounded-xl hover:scale-105 transition duration-300">Add Patient</button> 
        </form>
    </div>
  )
}

export default UserForm