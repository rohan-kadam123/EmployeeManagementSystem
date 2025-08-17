import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler =(e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
        
    };
  return (
    <div className="flex h-screen w-screen items-center justify-center ">
      <div className=" border border-emerald-400 p-10 rounded-2xl  w-[90%] max-w-md">
        <form  
        onSubmit={(e)=>{
            submitHandler(e);
        }}
        className="flex flex-col gap-5"
        >

          <h1 className="text-white font-bold text-4xl text-center mb-2">Login</h1>
          {/* <label className="label text-white font-bold text-2xl">Email:</label> */}
          <input 
             value={email}
             onChange={(e)=>{
                setEmail(e.target.value);
                
             }}
            className="border-2 border-emerald-500 bg-transparent px-5 py-3 rounded-full text-white text-center outline-none placeholder:text-gray-400 focus:border-emerald-300 focus:ring focus:ring-emerald-500/50 transition"
            type="email" 
            placeholder="Enter your email" 
            required
          />
          
          <input
            value={password}
             onChange={(e)=>{
                setPassword(e.target.value);
                
             }}
            className="border-2 border-emerald-500 bg-transparent px-5 py-3 rounded-full text-white text-center outline-none placeholder:text-gray-400 focus:border-emerald-300 focus:ring focus:ring-emerald-500/50 transition"
            type="password" 
            placeholder="Enter your password"
            required
          />
          
          <button 
            className="mt-3 bg-emerald-600 hover:bg-emerald-700 px-8 py-3 rounded-full text-lg font-semibold text-white shadow-lg hover:shadow-emerald-500/40 transition-all duration-300"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
