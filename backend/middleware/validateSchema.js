function validateSchema(req,res,next){
    const {name,email,department,age}=req.body; 
    const userAge=Number(age);
    if(typeof(name) !== "string" || typeof(email)!== "string" || typeof(department)!=="string" || age===undefined || age===""){
        return res.json({
            message:"invalid input"
        })
    }
    if(name.trim=="" || email.trimEnd==""||department.trim=="" || age<18 || age > 50){
        return res.json({
            message:"invalid input"
        })
    }
    req.body.age=userAge;
    next();
} 
export default validateSchema; 