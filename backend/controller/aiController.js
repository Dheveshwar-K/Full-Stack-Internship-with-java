import ai from "../config/gemini.js"; 
import  sanitizeOutput  from "../utils/sanitizeOutput.js"; 
import sanitizeHtml from 'sanitize-html';
export const askGemini = async(req,res)=>{ 
    try{ 
        // Get Question from frontend 
        const {question}=req.body; 
        // Check Question 
        if(!question || typeof question !== "string" || !question.trim()){
            return res.status(400).json({
                message:"Please Enter a Question"
            }); 
        } 
        const response = await ai.models.generateContent({
            model:"gemini-3.5-flash-lite",
            contents:question.trim()
        }); 
        // Get AI answer 
        // const answer = response.text; 
        const answer = sanitizeOutput(response.text||"");  
        // Send Answer to frontend 
        return res.status(200).json({
            success:true,
            answer
        }); 
    }  
    catch(error){
        console.error("Gemini Error:", error); 
        return res.status(500).json({
            success:false,
            message:"Unable to generate AI response"
        })
    }

}  
