import jwt from "jsonwebtoken" 
const authMiddleWare=(req,res,next)=>{
    // Get token from cookie 
    const token = req.cookies.token; 
    if(!token){
        return  res.status(401).json({
            message:"Please Login first"
        })
    }
    try{
        //  Verify JWT token 
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        ); 
        req.user=decoded
        next(); 
    } 
    catch(error){
        res.status(401).json({
            message:"Invalid token"
        }); 
    }
}
export default authMiddleWare; 
