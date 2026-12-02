// Code to connect with DB 
import mongoose from "mongoose"; 
async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URL); 
        console.log("MongoDB connected Successfully ... ");  
    }
    catch(error){
        console.log("DataBase connection failed ... "); 
        console.log(error.message); 
        process.exit(1);
    }
} 
export default connectDB; 

