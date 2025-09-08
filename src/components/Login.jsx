import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from 'axios'

function Login(){
    const navigate = useNavigate()
    const[uname,setuname] = useState("")
    const[upassword,setupassword] = useState("")

    function handlename(e){
        setuname(e.target.value)
    }

    function handlepassword(e){
        setupassword(e.target.value)      
    }

    function handlelogin(){
    const logindetails = axios.post("/api/login",{"username":uname,"password":upassword})
        logindetails.then(function(userdata){
            if(userdata.data===true){
                navigate('/success')
            }
            else{
                alert("You don't have an account! Please sign up.")
                navigate('/signup')
            }
        })
    }

    return(
        <div className="flex justify-center items-center h-screen overflow-auto">
            <div className="bg-blue-50 flex flex-col gap-6 items-center justify-center p-6 sm:p-10 md:p-16 w-full max-w-md rounded-xl text-blue-800 backdrop-blur-lg border">
                <h1 className="text-2xl sm:text-3xl font-semibold text-center">Welcome Back!!!</h1>
                <input className="px-4 py-2 border rounded-md w-full" type="text" name="username" placeholder="Username" value={uname} onChange={handlename}/>
                <input className="px-4 py-2 border rounded-md w-full" type="password" name="password" placeholder="Password" value={upassword} onChange={handlepassword}/>
                <button className="bg-blue-800 text-white px-6 py-2 border rounded-xl w-full sm:w-auto" onClick={handlelogin}>Login</button>
                <p className="text-sm text-center sm:text-base">
                    Do you haven't account?  
                    <span onClick={()=>navigate('/signup')} className="cursor-pointer font-bold hover:underline underline-offset-2 ml-1">
                        Register
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Login
