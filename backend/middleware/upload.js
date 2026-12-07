import path from 'path'; 
import multer from 'multer'; 
import uploadToCloudinary from '../utils/uploadToCloudinary.js'; 
// const storage=multer.diskStorage({
//     destination:'uploads/', 
//     filename:(req,file,cb)=>{
//         cb(null,Date.now()+'-'+file.originalname); 
//     }
// }); 
const storage=multer.memoryStorage(); 
const fileFilter=(req,file,cb)=>{
    const allowed=['image/jpeg','image/jpg','image/gif','image/png']; 
    if(allowed.includes(file.mimetype)){
        cb(null,true); 
    }
    else {
        cb(new Error('Invalid file type'),false); 
    }
}; 

const upload=multer({
    storage:storage, 
    fileFilter:fileFilter, 
    limits:{fileSize:2*1024*1024}//2MB limit 
}); 
export default upload; 
