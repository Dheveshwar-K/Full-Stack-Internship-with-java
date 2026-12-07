import React from 'react'

const UserDetails = ({name,email,age}) => {
  return (
    <div>
        <h3>{name}</h3> 
        <p>{email}</p> 
        <p>age : {age}</p> 
    </div>
  )
}

export default UserDetails 