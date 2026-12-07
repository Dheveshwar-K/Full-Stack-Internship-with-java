import axios from "axios";

const API_URL = "http://localhost:5001/api/users";

// Get All Users
export const getUsers = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Post - Add User
export const addUser = async (user) => {
    const response = await axios.post(API_URL, user);
    return response.data; 
};

// Update
export const updateUser = async (id, user) => {
    const response = await axios.put(`${API_URL}/${id}`, user);
    return response.data;
};

// Delete - Delete User
export const deleteUser = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

// Register User
export const registerUser = async (user) => {
    const response = await axios.post(`${API_URL}/register`, user);
    return response.data; 
}; 

// Login User
export const loginUser = async (user) => {
    const response = await axios.post(`${API_URL}/login`, user, {
        withCredentials: true
    });
    return response.data;
};

// Get User Profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, {
        withCredentials: true
    });
    return response.data;
};

// Logout
// export default UserApi;


/*
import axios from "axios"; 
const API_URL = "http://localhost:5001/api/users"; 

// Get All Users 
export const getUsers=async ()=>{
    const response=await axios.get(API_URL); 
    return response.data; 
} 

// Post - Add Users 
export const addUser=async(user)=>{ 
    const response=await axios.post(API_URL,user);
    return response.data;
} 
// Update 
export const updateUser=async(id,user)=>{
    const response=await axios.put(`${API_URL}/${id}`,user);
    return response.data;
}

// Delete - Delete User ... 
export const deleteUser=async(id)=>{
    const response=await axios.delete(`${API_URL}/${id}`); 
    return response.data; 
}; 

export const registerUser=async (user)=>{
    const response=await axios.post(`${API_URL}/register`, user);
    return  response.data;
}
export const loginUser=async (user)=>{
    const response=await axios.post(`${API_URL}/login`, user,{
        withCredentials:true
    });
    return  response.data;
}

//  Get user Profile 
export const getProfile=async()=>{
    const response=await axios.get(`${API_URL}/profile`,
        {withCredentials:true}); 
    return response.data; 
} 
// Logout 














// export default UserApi; 
*/