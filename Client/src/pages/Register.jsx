
import { useForm } from "react-hook-form";
import { registerUser } from "../services/UserApi";

function Register() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    // Register User
    const onSubmit = async (formData) => {
        try {
            await registerUser(formData);
            alert("Registration Successful");
        }
        catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="m-20 mt-10 p-7 bg-slate-100 rounded-xl border border-slate-300">

            <div className="text-2xl text-center font-bold rounded-full mt-2 p-3 border border-slate-300 bg-white text-slate-800">
                Patient Registration Form
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>

                <h1 className="mt-4">
                    Name :
                    <input
                        className="bg-white rounded-lg m-1 p-2 border border-slate-300"
                        {...register("name", {
                            required: "Name is required"
                        })}
                        placeholder="Enter Patient Name..."
                    />
                    <p className="text-red-500">{errors.name?.message}</p>
                </h1>

                <h1 className="mt-3">
                    Email :
                    <input
                        type="email"
                        className="bg-white rounded-lg m-1 p-2 border border-slate-300"
                        {...register("email", {
                            required: "Email is required"
                        })}
                        placeholder="Enter Email..."
                    />
                    <p className="text-red-500">{errors.email?.message}</p>
                </h1>

                <h1 className="mt-3">
                    Age :
                    <input
                        type="number"
                        className="bg-white rounded-lg m-1 p-2 border border-slate-300"
                        {...register("age", {
                            required: "Age is required",
                            valueAsNumber: true,
                            min: {
                                value: 18,
                                message: "Minimum age is 18"
                            }
                        })}
                        placeholder="Enter Age..."
                    />
                    <p className="text-red-500">{errors.age?.message}</p>
                </h1>

                <h1 className="mt-3">
                    Department :
                    <select
                        className="bg-white m-1 p-2 border border-slate-300 rounded-xl"
                        {...register("department", {
                            required: "Department is required"
                        })}
                    >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="CSE">CSE</option>
                        <option value="CSBS">CSBS</option>
                        <option value="ECE">ECE</option>
                        <option value="AIDS">AIDS</option>
                        <option value="AIML">AIML</option>
                        <option value="MECH">MECH</option>
                    </select>
                    <p className="text-red-500">{errors.department?.message}</p>
                </h1>

                <h1 className="mt-3">
                    Password :
                    <input
                        type="password"
                        className="bg-white rounded-lg m-1 p-2 border border-slate-300"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must contain at least 6 characters"
                            }
                        })}
                        placeholder="Enter Password..."
                    />
                    <p className="text-red-500">{errors.password?.message}</p>
                </h1>

                <button
                    type="submit"
                    className="bg-teal-600 text-white m-2 p-2 border border-teal-700 rounded-xl hover:scale-105 transition duration-300"
                >
                    Register Patient
                </button>

            </form>
        </div>
    );
}

export default Register;































// import {useState} from "react";
// import {registerUser} from "../services/UserApi";
// function Register(){
//     const[form,setForm]=useState({
//         name:"",
//         email:"",
//         department:"",
//         age:"",
//         password:""
//     });
//     // update form values
//     const handleChange = (e)=>{
//         setForm({
//             ...form,
//             [e.target.name]: e.target.value
//         });
//     };
//     //Register User
//     const handleSubmit = async(e)=>{
//         e.preventDefault();
//         try{
//             await registerUser(form);
//             alert("Registration Successfull");
//         }
//         catch (err) {
//             console.error(err);
//             alert(err.response?.data?.message || "Registration Failed");
//         }
//     } 
//     return (
//         // // <form onSubmit={handleSubmit}>
//         //     {/* <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
//         //     <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
//         //     <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
//         //     <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
//         //     <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} /> */}
//             // {/* <button type="submit">Register</button> */} 
//             <div className='m-20 h-100 mt-10 p-7 bg-slate-100 rounded-xl border border-slate-300'> 
//                 <div className=' text-2xl mx-auto font-bold rounded-full mt-10 p-2 border border-slate-300 bg-white text-slate-800'>
//                     Patient Registration Form </div>
//                     <form onSubmit={handleSubmit(submit)}>
//                         <h1>Name : <input className="bg-white rounded-lg m-1 border border-slate-300" {...register("name")} placeholder="  Enter Patient Name... "/> </h1>
//                         <h1>Email : <input className="bg-white rounded-lg m-1 border-2 border-slate-300" {...register("email")} placeholder="  Enter Email... "/> 
//                         <p>{errors.email?.message}</p> </h1> 
//                         <h1>Age : <input className="bg-white rounded-lg m-1 border border-slate-300" {...register("age")} placeholder="    Enter Age... "/> 
//                         <p>{errors.age?.message}</p></h1>
//                         <h1>Department : 
//                             <select className="bg-white m-1 border border-slate-300 rounder-xl"{...register("course")}>
//                                 <option>IT</option>
//                                 <option>CSE</option>
//                                 <option>CSBS</option> 
//                                 <option>ECE</option>
//                                 <option>AIDS</option>
//                                 <option>AIML</option>
//                                 <option>MECH</option>
//                             </select>
//                             <p>{errors.course?.message}</p> 
//                         </h1>
//                     <button type="submit" className="bg-teal-600 text-white m-1 border border-teal-700 rounded-xl hover:scale-105 transition duration-300">Add Patient</button> 
//                 </form>
//                 </div>
//             // </form> 
//     );
// }
// export default Register; 