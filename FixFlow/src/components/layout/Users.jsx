// import React from 'react'

// const Users = () => {
//   return (
//     <div>Users</div>
//   )
// }

// export default Users 

import axios from 'axios'
import { useState, useEffect } from 'react'
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser
} from "../../services/UserApi"


const Users = () => {
  const [users, setUsers] = useState([])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    age: ""
  })

  const [editId, setEditId] = useState(null)

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const userData = {
        ...formData,
        age: Number(formData.age)
      }

      if (editId) {
        await updateUser(editId, userData)
        alert("User Updated Successfully")
      }
      else {
        await addUser(userData)
        alert("User Added Successfully ... ")
      }

      setFormData({
        name: "",
        email: "",
        department: "",
        age: ""
      })

      setEditId(null)
      fetchUsers()
    }
    catch (error) {
      console.log(error)
      alert(error.response?.data?.message || "Something went Wrong")
    }
  }

  // Handle Cancel
  const handleCancel = () => {
    setEditId(null)

    setFormData({
      name: "",
      email: "",
      department: "",
      age: ""
    })
  }

  // Handle Delete
  const handleDelete = async (id) => {
    try {
      await deleteUser(id)
      alert("User Deleted Successfully ... ")
      fetchUsers()
    }
    catch (error) {
      console.log(error)
      alert("Error deleting user ...")
    }
  }

  // Get - Fetch all Users
  const fetchUsers = async () => {
    try {
      const data = await getUsers()
      setUsers(data)
    }
    catch (error) {
      console.log("Error fetching users:", error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Handle Edit
  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      department: user.department,
      age: user.age
    })

    setEditId(user._id)
  }

  return ( 
    <div>
      <h1>User Management System</h1>

      <h2>{editId ? "Update User" : "Add User"}</h2>

      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          min="18"
          max="50"
          required
        />

        <br /><br />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>

        {editId && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>User List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.department}</td>
              <td>{user.age}</td>

              <td>
                <button onClick={() => handleEdit(user)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(user._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Domain Whitelisting
// api.interceptors.request.use((config) => {
//   const url = new URL(config.url, config.baseURL)

//   if (url.origin !== allowedDomain) {
//     throw new Error("Request to unallowed domain")
//   }

//   return config
// })

export default Users 