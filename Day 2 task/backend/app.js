import express from "express" 
import helmet from "helmet" 
import errorHandler from "./middleware/errorHandler.js"; 
import userRouter from "./route/userRouter.js";

const app=express(); 
// below line -> read json data from request body
app.use(express.json());   // we should use it like function ... 
// below line -> add security header 
app.use(helmet()) 
app.use("/api/users",userRouter); 
// simple api route 
app.get("/api/user",(req,res)=>{
    res.json({
        "message":"Hostellers api routes"
    })
})
app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})
app.use(errorHandler);
export default app; 