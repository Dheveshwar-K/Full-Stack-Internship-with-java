import jwt from "jsonwebtoken"; 

const socketAuth = (socket,next)=>{
    try{
        // Get Cookies from the connection request 
        const cookieHeader =socket.handshake.headers.cookie||""; 
        
        // Find the token cookie 
        const token=cookieHeader 
        .split(";")
        .find((item)=>item.trim().startsWith("token=")) 
        ?.split("=")[1];  

        // Check Token 
        if(!token){
            return next(new Error("Authentication required ")); 

        } 
        // Find the token Cookie 
        const decoded=jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET 
        ) 
        // Store User Details 
        socket.user=decoded; 
        next(); 
    }  
    catch(error){ 
        next(new Error("Invalid or Experied token ... ")); 
    }
} 
export default socketAuth; 
