import {z} from "zod"; 
const clean=(text)=>text.replace(/[<>]/g,""); 
const studentSchema=z.object({
name:z.coerce
    .string()
    .min(4, "must be 4 characters") 
    .max(20,"maximum 20 characters") 
    .trim()
    .regex(/^[A-Za-z .]+$/,"Invalid Name")  
    .toLowerCase() 
    .trim() 
    .transform(clean) , 
    email:z.coerce
    .string()
    .email(),
    age:z.coerce
    .number() 
    .min(18,"Minimum age should be 18!")
    .max(80,"Maximum age should not be more than 80!"),
    course:z.enum(["CSE","IT","ECE","MECH"],{
        message:"Select a course",
    }),
}) 
export default studentSchema
