import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

function Signup(){
    const navigate = useNavigate()
    const[sname,setsname]=useState("")
    const[spassword,setspassword]=useState("")
    const[scpassword,setscpassword]=useState("")

    function handlesname(e){
        setsname(e.target.value)
    }

    function handlespassword(e){
        setspassword(e.target.value)
    }

    function handlescpassword(e){
        setscpassword(e.target.value)
    }

    function handlesignup(){
        if(spassword !== scpassword){
            alert("Passwords don't match")
            return
        }
    const signupdetails = axios.post("/api/signup",{"username":sname,"password":spassword})
        signupdetails.then(function(response){
            if(response.data.success){
                alert("Signup successfully. Please login")
                navigate('/')
            }
            else{
                alert(response.data.message)
            }
        })
    }

    return(
        <div className="flex justify-center items-center h-screen  overflow-auto">
            <div className="bg-blue-50 flex flex-col gap-6 items-center justify-center p-6 sm:p-10 md:p-14 w-full max-w-md rounded-xl text-blue-800 backdrop-blur-lg border">
                <h1 className="text-2xl sm:text-3xl font-semibold text-center">Welcome Back!!!</h1>
                <input className="px-4 py-2 border rounded-md w-full" type="text" name="usename" placeholder="Username" value={sname} onChange={handlesname}/>
                <input className="px-4 py-2 border rounded-md w-full" type="password" name="password" placeholder="Password" value={spassword} onChange={handlespassword}/>
                <input className="px-4 py-2 border rounded-md w-full" type="password" name="confirmpassword" placeholder="Confirm Password" value={scpassword} onChange={handlescpassword}/>
                <button className="bg-blue-800 text-white px-6 py-2 border rounded-xl w-full sm:w-auto" onClick={handlesignup}>Signup</button>
                <p className="text-sm text-center sm:text-base">
                    Already have an account?  
                    <span onClick={()=>navigate('/')} className="cursor-pointer font-bold hover:underline underline-offset-1 ml-1">
                        Login
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Signup
