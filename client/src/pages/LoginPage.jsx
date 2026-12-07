import React, { useState, useContext } from 'react'
import assets from '../assets/assets'
import { AuthContext } from '../../context/ContextProvider'

function LoginPage() {

   const [currentState,setCurrentState] = useState("signup")
   const [fullName,setFullName] = useState("")
   const [email,setEmail] = useState("")
   const [password,setPassword] = useState("")
   const [bio,setBio] = useState("")
   const [isDataSubmitted,setIsDataSubmitted] = useState(false)

   const {login} = useContext(AuthContext)

  const handleSubmit = (event)=>{
     event.preventDefault()

     if(currentState == 'signup' && !isDataSubmitted)
     {
       setIsDataSubmitted(true)
      
       return 
     }
      login(currentState === "signup" ? 'signup' : "login",{fullName,email,password,bio})
  }

  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center 
    gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl '>
      {/*----cote gauche---- */}
      <img src={assets.logo_big} alt="" className="w-[min(30vw,250px)]" />
      {/*------cote droit----- */}

      <form onSubmit={handleSubmit} className="border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg
      ">
        <h2 className="font-medium text-2xl flex justify-between items-center">
          Sign Up
          {
            isDataSubmitted &&  <img onClick={()=>{setIsDataSubmitted(false)}} src={assets.arrow_icon} alt="" className='w-5 cursor-pointer'/>
          }
         
        </h2>
          {currentState === "signup" && !isDataSubmitted && (
             <input type="text" className="p-2 border border-gray-500 rounded-md focus:outline-none" 
        placeholder='full name' value={fullName} onChange={(e)=>{setFullName(e.target.value)}}required/>
          )}
          {!isDataSubmitted &&(
            <>
              <input type="email" placeholder='Email Address' required className='p-2 border border-gray-500 focus:outline-none focus:ring-2 
              focus:ring-indigo-500' onChange={(e)=>{setEmail(e.target.value)}} value={email}/>
              <input type="password" placeholder='Password' required className='p-2 border border-gray-500 focus:outline-none focus:ring-2 
              focus:ring-indigo-500' onChange={(e)=>{setPassword(e.target.value)}} value={password}/>
            </>
          )

          }
          {
            currentState==="signup" && isDataSubmitted && (
               <textarea row={4} className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
               placeholder='Provide a short bio...'
               onChange={(e)=>{setBio(e.target.value)}} value={bio}></textarea>
            )
          }
          <button type='submit' className='py-3 bg-linear-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'>
            {currentState ==="signup" ?"Create Account":'Login Now'}
          </button>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <input type='checkbox'/>
            <p>agree with the terms of uses and privacy policy</p>
          </div>
          <div className="flex flex-col gap-2">
            {currentState == 'signup' ?(
              <p className='text-sm text-gray-500' onClick={()=>{setCurrentState('login'); setIsDataSubmitted(false)}}>
              alread have an account ? <span className='font-medium text-violet-500 cursor-pointer '>Login Here !</span>
            </p>
            ) :(<p className='text-sm text-gray-500' onClick={()=>{setCurrentState('signup')}}>
              Create an account <span className='font-medium text-violet-500 cursor-pointer ' onClick={()=>{ setCurrentState('signup')}}>Click Here !</span>
            </p>)}
          </div>
      </form>
      
    </div>
  )
}

export default LoginPage