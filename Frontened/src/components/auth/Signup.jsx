import React, { useState } from "react";
// import Navbar from "../shared/Navbar";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { handler } from "tailwindcss-animate";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { USER_API_END_POINT } from "@/utils/apis";
import axios from "axios";
import { setloading } from "@/redux/authslice";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";
// setuser
const Signup = () => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setInput({ ...input, file });
  };

  const dispach = useDispatch();
  const { loading } = useSelector((store) => store.auth);

  const navigate = useNavigate();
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
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });

  const foamhandler = async (e) => {
    e.preventDefault();
    // Check if input is defined
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispach(setloading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/");
        toast.success(res.data.message);

      }
    } catch (error) {
      console.error(error);
      const errorMessage = error.response
        ? error.response.data.message || "An error occurred"
        : "Network error. Please check your connection.";
      toast.error(errorMessage);
    } finally {
      dispach(setloading(false));
    }
  };

  return (
    <div className="">
      {/* <Navbar /> */}
      <div className="flex justify-center w-screen ">
        <div className="px-6 border-2 w-[500px] mt-20 shadow-lg overflow-hidden">
          <form action="" onSubmit={foamhandler}>
            <h1 className="mt-0 text-4xl font-semibold text-center ">
              Sign up
            </h1>
            <div className="mt-7">
              <label className="mr-2 ">Full Name</label>
              <br />
              <input
                className="w-full p-0 m-1 border-2"
                type="text"
                placeholder="Enter your name"
                value={input.fullname}
                onChange={(e) =>
                  setInput({ ...input, fullname: e.target.value })
                }
              />
            </div>
            <div className="mt-2">
              <label className="mb-2 "> Email</label>
              <br />
              <input
                className="w-full px-0 m-1 border-2"
                type="email"
                placeholder="Enter email"
                value={input.email}
                onChange={(e) => setInput({ ...input, email: e.target.value })} // Corrected
              />
            </div>
            <div className="mt-2">
              <label className="mr-2 "> Phone Number</label>
              <br />
              <input
                className="w-full px-0 m-1 border-2"
                type="number"
                placeholder="Enter phone number"
                value={input.phoneNumber}
                onChange={(e) =>
                  setInput({ ...input, phoneNumber: e.target.value })
                } // Corrected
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
                onChange={(e) =>
                  setInput({ ...input, password: e.target.value })
                } // Corrected
              />
            </div>
            <div className="flex mt-2 mb-1">
              <RadioGroup className="flex">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    onChange={(e) => {
                      setInput({ ...input, role: e.target.value });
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
                      setInput({ ...input, role: e.target.value })
                    }
                    id="roleinput"
                  />
                  <Label htmlFor="r2">Recuiter</Label>
                </div>
              </RadioGroup>
              <div className="flex items-center gap-2 ml-16">
                <Label>Profile</Label>

                <input
                  type="file"
                  name="file"
                  id="file"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div className="w-[100%]">
              {" "}
              {loading ? (
                <Button className="items-center justify-center w-full my-4 text-center">
                  {" "}
                  <Loader2 className="mr-4 h-[5%]  w-[5%] animate-spin text-center items-center justify-center" />{" "}
                  Please wait
                </Button>
              ) : (
                <button className="w-[100%] bg-black text-white" type="submit">
                  Signup
                </button>
              )}{" "}
            </div>
            <h4 className="text-center">
              already have an account{" "}
              <Link to="/login" className="text-red-700 underline">
                Login
              </Link>
            </h4>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
