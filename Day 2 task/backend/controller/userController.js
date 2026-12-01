import User from '../model/user.js' 

export const getUsers=async(req,res)=>{
    const users=await User.findAll(); 
    res.json(users); 
} 
// add student 
export const addUser=async(req,res)=>{
    const user=await  User.insertOne(req.body); 
    res.status(200).json(user); 
} 

// get One Student 
export const getUser=async(req,res)=>{
    const  user=await  User.findById(req.params.id); 
    if(!user){
        return res.status(404).json({
            "message":" User Not Found ... " 
        })
    }
    res.status(200).json(user); 
} 
// Update 
export const updateUser=async(req,res)=>{
    const  user=await  User.findByIdAndUpdate(
        req.params.id 
    )
    if(!user){
        return res.status(404).json({
            "message":" User not found"
        })
    }
    res.status(201).json(user); 
}
// Delete 
export const deleteUser=async(req,res)=>{
    const  user=await User.findByIdAndDelete(
        req.params.id
    )
    if(!user){
        return res.status(404).json({
            "message":" User not found"
        })
    }
    res.status(200).json({
        "message":" User deleted successfully"
    }); 
} 
