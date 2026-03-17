import React, { useState } from "react";
// import Navbar from "../shared/Navbar";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { handler } from "tailwindcss-animate";
import { Link, useNavigate } from "react-router-dom";
import { USER_API_END_POINT } from "@/utils/apis";
import { toast } from "sonner";
import axios from 'axios'
import { authslice, setloading, setuser } from "@/redux/authslice";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";


const Login = () => {

const  {selector}=useSelector((store)=>store.auth)
const dispatch=useDispatch();


  const navigate=useNavigate()
  const [isactive, setisactive] = useState(false);

  const handleClick = () => {
    setTimeout(() => {
      setisactive(true);
      setTimeout(() => {
        setisactive(false);
      }, 100);
    }, 110);
  };
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  const foamhandler = async(e) => {
  
    e.preventDefault();
    try{
      dispatch(setloading(true))
      const res=await axios.post(`${USER_API_END_POINT}/login`,input,{
        
        headers:{
          "Content-Type":"application/json"
          },

          withCredentials:true,
      })
      if(res.data.success){  
        dispatch(setuser(res.data.user))
        navigate("/")
        toast.success(res.data.message)
    
      }
    }catch(error){
      console.log(error);
            toast.error(error.response.data.message);
    }finally{
      dispatch(setloading(false))

    }
  };
  return (
    <div className="">
      {/* <Navbar /> */}
      <div className="flex justify-center w-screen ">
        <div className="px-6 border-2 w-[500px] mt-20 shadow-lg  overflow-hidden">
          <form
            action=""
            onSubmit={(e) => {
              foamhandler(e);
            }}
          >
            <h1 className="mt-0 text-4xl font-semibold text-center ">Login</h1>

            <div className="mt-2">
              <label className="mb-2 "> Email</label>
              <br />
              <input
                className="w-full px-0 m-1 border-2"
                type="email"
                placeholder="Enter email"
                value={input.email}
                onChange={(e) => {
                  setInput({...input,email:e.target.value})
                }}
              />
            </div>

            <div className="mt-2">
              <label className="mr-2 "> Password</label>
              <br />
              <input
                className="w-full px-0 m-1 border-2"
                type="password"
                placeholder="Enter password"
                value={input.password}
                onChange={(e) => {
                  setInput({...input,password:e.target.value});
                }}
              />
            </div>
            <div className="flex mt-2 mb-3">
              <RadioGroup className="flex">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    onChange={(e) => {
                      setInput({...input,role:e.target.value});
                    }}
                    name="role"
                    value={"student"}
                    checked={input.role === "student"}
                    id="roleinput"
                  />
                  <Label htmlFor="r1">Student</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="role"
                    value={"recuiter"}
                    checked={input.role == "recuiter"}
                    onChange={(e) =>
                      setInput({ ...input ,  role: e.target.value })
                    }
                    id="roleinput"
                  />
                  <Label htmlFor="r2">Recuiter</Label>
                </div>
              </RadioGroup>
            </div>
            {
              selector?<Button className="items-center justify-center w-full my-4 text-center"> <Loader2 className='mr-4 h-[5%]  w-[5%] animate-spin text-center items-center justify-center' /> Please wait </Button>:

            <button
              onClick={handleClick}
              type="submit"
              className={`w-full text-white bg-black h-7 mb-2 ${
                isactive ? "bg-blue-700" : "bg-black"
              }`}
            >
              LOGIN
            </button>
            }
            <h4 className="mb-2 text-center">
              Create an account{" "}
              <Link to="/signup" className="text-red-700 underline ">
                Sign up
              </Link>
            </h4>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
