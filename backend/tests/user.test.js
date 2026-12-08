import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import request from "supertest"; 
import app from "../app.js";  
import connectDB from "../config/db.js"; 
import mongoose from "mongoose";
import dotenv from "dotenv"; 
dotenv.config(); 

// import {connectTestDB,clearTestDB,closeTestDB} from "./setup.js"; 

// beforeAll(async()=>{
//     await connectTestDB(); 
// })
// beforeEach(async()=>{
//     await clearTestDB(); 
// }) 
// afterAll(async()=>{
//     await closeTestDB();
// }) 

// Runs before all tests 
beforeAll(async()=>{
    await connectDB(); 
},30000); 

// Runs after all tests 
afterAll(async()=>{
    await mongoose.disconnect(); 
}); 


// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config();



describe("User API Testing",()=>{
    // test case 1 
    test("GET users",async ()=>{
        const response=await request(app)
        .get("/api/users"); 
        expect(response.statusCode).toBe(200); 
    }) 

    // test case 2 
    test("POST user",async()=>{
        const newUser={
            name:"ViswaMahesh",
            email:`viswamahesh_${Date.now()}@gmail.com`,
            department:"CSE",
            age:22,
            password:"password123",
            imageUrl:"https://example.com/image.jpg",
            imagePublicId:"image123"
        }
        const response=await request(app)
        .post("/api/users")
        .send(newUser);
        
        expect(response.statusCode).toBe(201); 
        expect(response.body.message).toBe("User created successfully"); 
    })
    // test case 3 
    test("PUT user",async()=>{
        const newUser={
            name:"Prabhu",
            email:`prabhu_${Date.now()}@gmail.com`,
            department:"CSE",
            age:22,
            password:"password123",
            imageUrl:"https://example.com/image.jpg",
            imagePublicId:"image123"
        }
        const response=await request(app)
        .post("/api/users")
        .send(newUser);
        let userId=response.body.user._id; 
        const updatedUser={
            name:"nam",
            email:`nam_${Date.now()}@gmail.com`,
            department:"ECE",
            age:22,
            password:"password123",
            imageUrl:"https://example.com/image.jpg",
            imagePublicId:"image123"
        } 
        const updateResponse=await request(app)
        .put(`/api/users/${userId}`)
        .send(updatedUser);
        expect(updateResponse.statusCode).toBe(200);
      
    })
    // test case 4
    test("DELETE user", async () => {
        const newUser = {
            name: "Thiano",
            email:`thiano_${Date.now()}@gmail.com`,
            department: "CSE",
            age: 22,
            password: "password123",
            imageUrl: "https://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // 1. Create a user first to get its _id
        const createResponse = await request(app)
            .post("/api/users")
            .send(newUser);

        const userId = createResponse.body.user._id;

        // 2. Send DELETE request for that user
        const deleteResponse = await request(app)
            .delete(`/api/users/${userId}`); 

        expect(deleteResponse.statusCode).toBe(200);
        expect(deleteResponse.body.message).toBe("Deleted successfully");

        // 3. (Optional) Verify the user no longer exists in the DB
        const getResponse = await request(app)
            .get(`/api/users/${userId}`);

        expect(getResponse.statusCode).toBe(404);
    });

})




















// // Runs before all tests 
// beforeAll(async()=>{
//     await connectDB(); 
// },15000); 

// // Runs after all tests 
// afterAll(async()=>{
//     await mongoose.disconnect(); 
// }); 



// describe("User API Testing",()=>{
//     // Test 1: Public API 
//     test("GET /api/user should return success",async()=>{
//         const response=await request(app).get("/api/user"); 

//         expect(response.status).toBe(200); 
//         expect(response.body.message).toBe("User API Routes"); 
//     })
//     // Test 2: api route for userroutes 
//     test("GET /api/users should return 401",async()=>{
//         const response= await request(app).get("/api/users"); 
//         expect(response.status).toBe(401); 
//     })
// }) 


// 401 status authorization ... 

// // Create an agent to maintain login cookies ... 
// const agent=request.agent(app); 
// let userId; 
 
// // Unique email for every test run 

// const testUser={
//     name:"Test User",
//     email:`test@gmail.com`, 
//     department:"Computer Science",
//     age:22, 
//     password:"test123456", 
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// }; 


// beforeAll(async ()=>{
//     await connectDB(); 
//     const login=await agent
//     .post("/api/users/login")
//     .set("Content-Type","application/json; charset=utf-8") 
//     .send({
//         email:process.env.TEST_EMAIL, 
//         password:process.env.TEST_PASSWORD
//     }) 
//     console.log("Login status:",login.status); 
//     console.log("Login response:",login.body); 
//     expect(login.status).toBe(200); 
// },30000); 

// // Close DB after all tests 
// afterAll(async ()=>{
//     await mongoose.disconnect(); 
// },10000); 
// describe("User CRUD Testing",()=>{
//     test("POST-Add user",async()=>{
//         const response=await agent 
//         .post("/api/users") 
//         .send(testUser); 
//     expect(response.status).toBe(201); 
//     expect(response.body.message).toBe("User created successfully"); 
//     })
// }) 
