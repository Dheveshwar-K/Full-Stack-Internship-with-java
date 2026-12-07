import {useState} from "react";
import {registerUser} from "../services/UserApi";
function Register(){
    const[form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:""
    });
    // update form values
    const handleChange = (e)=>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };
    //Register Student
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            await registerUser(form);
            alert("Registration Successfull");
        }
        catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Registration Failed");
        }
    } 
    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
            <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
            <button type="submit">Register</button>
        </form> 
    );
}
export default Register;  