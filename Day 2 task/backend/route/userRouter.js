import express from "express"; 
import {
    getUsers,
    addUser,
    getUser,
    updateUser,
    deleteUser,
    registerUser,
    loginUser
}
from "../controller/userController.js"; // if space given and written means error reduced ... 
import validateSchema from "../middleware/validateSchema.js"; 
import upload from "../middleware/upload.js"
const router=express.Router(); 
router.get("/",getUsers);
router.post("/",upload.single("file"),validateSchema,addUser); 
router.get("/:id",getUser); // Get single student details ... 
router.put("/:id",validateSchema,updateUser); 
router.delete("/:id",deleteUser); 
router.post("/register", registerUser);
router.post("/login", loginUser); 

router.post("/uploads", upload.single("file"), (req, res) => {
    if(!req.file){
        return res.status(400).json({ error: "No file uploaded." })
    }else{
        res.status(200).json({ message: "File uploaded successfully.", file: req.file })
    }
 })


export default router; 
