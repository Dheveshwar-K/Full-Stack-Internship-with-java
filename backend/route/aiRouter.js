import express from "express"; 
import {askGemini} from "../controller/aiController.js"; 
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router=express.Router(); 
// Only logged-in users can ask Gemini 
// router.post("/ask",authMiddleWare,askGemini); 
// AI Assistant route 
router.post(
    "/ask", 
    aiRateLimiter, 
    askGemini 
); 
export default router; 

