import React from 'react'
import { useState } from 'react';
const Login = ({handleLogin}) => {


    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    //for avoid form's default behaviour
    const submitHandler= (e)=>{
      e.preventDefault()
      handleLogin(email,password)
      //again inputs get empty
      setEmail('')
      setPassword('')
    }
  return (
    <div className='flex h-screen w-screen bg-black items-center justify-center'>
      
        <div className='border-2 rounded-xl border-red-900 p-20' >

            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'>
                <input value={email} onChange={(e)=>{
                   setEmail(e.target.value)
                }} 
                required className='border-2 outline-none bg-transparent placeholder:text-gray-400 font-medium  border-red-900 py-2 px-6 text-xl text-white rounded-full' type="email" placeholder='Enter Your Email' />
                <input value={password} onChange={(e)=>{
                   setPassword(e.target.value)
                }}
                required className='border-2 outline-none bg-transparent mt-3 placeholder:text-gray-400 font-medium  border-red-900 py-2 px-6 text-xl text-white rounded-full' type="password" placeholder='Enter Password' />
                <button className=' text-white mt-5 border-none outline-none hover:bg-red-900 placeholder:text-gray-400 bg-red-800 py-2 px-8 w-full text-xl rounded-full'>Login In</button>
            </form>
        </div>
    </div>
  )
}

export default Login