//javascript 
import User from '../model/user.js' 

//Get All Users ... 
export const getUsers=async(req,res)=>{ 
    try{
    const users=await User.find(); 
    res.status(200).json(users);} 
    catch(err){
        res.status(500).json({message:err.message}); 
    }
} 

//POST- add user 
export const addUser=async(req,res)=>{ 
    try{
    const user=await User.create(req.body); 
    res.status(201).json(user);} 
    catch(err){
        res.status(400).json({message:err.message}); 
    }
} 

//GET- get One User 
export const getUser=async(req,res)=>{ 
    try{
    const user=await User.findById(req.params.id); 
    if(!user){
        return res.status(404).json({
            "message":"User Not Found ... " 
        })
    }
    res.status(200).json(user);} 
    catch(err){
        res.status(500).json({message:err.message}); 
    }
} 
// Update 
export const updateUser=async(req,res)=>{ 
    try{
    const user=await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true,runValidators:true}
    )
    if(!user){
        return res.status(404).json({
            "message":"user not found"
        })
    }
    res.status(200).json(user);}
    catch(err){res.status(400).json({message:err.message});}
}
// Delete 
export const deleteUser=async(req,res)=>{ 
    try{
    const user=await User.findByIdAndDelete(
        req.params.id
    )
    if(!user){
        return res.status(404).json({
            "message":"user not found"
        })
    }
    res.status(200).json({
        "message":"user deleted successfully"
    });} 
    catch(err){res.status(400).json({message:err.message});}
}
