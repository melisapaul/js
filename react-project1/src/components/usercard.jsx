import React from 'react'

const Usercard = () => {
  return (
    <div className='user-container'>
        <p id='user-name'>Melisa Paul</p>
        <img id='user-img' src='https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' alt='user image'/>
      <p id='user-desc'>Frontend Developer</p>
    </div>
  )
}

export default Usercard
