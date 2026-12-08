import mongoose from "mongoose"; 
import request from "supertest"; 
import app from "../app.js"; 
import connectDB from "../config/db.js"; 




describe("User API Testing",()=>{
    // Test 1: Public API 
    test("GET /api/User should return success",async()=>{
        const response=await request(app).get("/api/User"); 

        expect(response.status).toBe(200); 
        expect(response.body.message).toBe("User API Routes"); 
    })

}) 
