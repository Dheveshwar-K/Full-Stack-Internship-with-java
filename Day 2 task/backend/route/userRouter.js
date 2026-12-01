import express from "express"; 
import {
    getUsers,
    addUser,
    getUser,
    updateUser,
    deleteUser
}
from "../controller/userController.js"; // if space given and written means error reduced ... 
import validateSchema from "../middleware/validateSchema.js"; 
const router=express.Router(); 
router.get("/",getUsers);
router.post("/",validateSchema,addUser); 
router.get("/:id",getUser); // Get single student details ... 
router.put("/:id",validateSchema,updateUser);
router.delete("/:id",deleteUser);
export default router; 