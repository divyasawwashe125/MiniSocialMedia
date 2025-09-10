import React, { useState } from 'react'
import '/App.css'
import {Link} from 'react-router-dom'
import {auth} from '/firebase'
import {createUserWithEmailAndPassword} from 'firebase/auth'
const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) =>{
    e.preventDefault()
    try{
       await createUserWithEmailAndPassword(auth,email,password)
       console.log("Account Created")
    } catch(err) {
      console.log(err)
    }
  }
  return (
    <div className='signup'>
      <form className='signupform' onSubmit={handleSubmit}>
        <h2>SignUp</h2>
        <label htmlfor="email">
          Email:
          <input type="text" onChange={(e)=> setEmail(e.target.value)}/>
        </label>

        <label type="password" onChange={(e)=> setPassword(e.target.value)}>
         password:
          <input type='password'/>
        </label>

        <button type='submit'>SignUp</button>
        <p>Already Registered? <link to="/login">Login</link></p>
      </form>
    </div>
  )
}

export default Signup