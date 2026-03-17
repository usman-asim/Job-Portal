import React from "react";
import { Link, Navigate, NavLink, useNavigate } from "react-router-dom";
// Companies
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover.jsx";
import { Button } from "@/components/ui/button.jsx";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar.jsx";
import { LogOut, User2 } from "lucide-react";
import Job from "../Job";
import { setuser } from "@/redux/authslice";
import { useDispatch, useSelector } from "react-redux";
import Browse from "../Browse";
import store from "@/redux/store";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/apis";
import { toast } from "sonner";
import Companies from "../Admin/Companies";
import { setsinglecompany, setallcompanies } from "@/redux/Company_slice";

// import { button } from '@/components/ui/button.jsx';
const Navbar = () => {
  const selector = useDispatch();
  const { user } = useSelector((store) => store.auth);
  const Navigate = useNavigate();
  const logout = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        selector(setuser(null));
        // selector(setsinglecompany(null));
        // selector(setallcompanies(null));
        toast.success(res.data.message);
        Navigate("/");
      }
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
  };

  return (
    <div className="bg-white ">
      <div className="flex items-center justify-between h-16 mx-auto max-w-7xl">
        <div className="text-2xl font-bold ">
          Job <span className="text-[#F83002]">Portal</span>
        </div>
        <div className="flex items-center">
          {user?.role === "recuiter" ? (
            <>
              <ul className="flex gap-5 mr-5 test-4xl">
                <li>
                  <NavLink
                    to="/Companies"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#F83002] border-b-[1.5px] border-[#F83002]"
                        : "text-black "
                    }
                  >
                    Companies
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/Admin/Jobs"
                    activeClassName="active"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#F83002] border-b-[1.5px] border-[#F83002]"
                        : "text-black"
                    }
                  >
                    Jobs
                  </NavLink>
                </li>
              </ul>
            </>
          ) : (
            <>
              <ul className="flex gap-5 test-4xl">
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#F83002] border-b-[1.5px] border-[#F83002]"
                        : "text-black"
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/Job"
                    activeClassName="active"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#F83002] border-b-[1.5px] border-[#F83002]"
                        : "text-black"
                    }
                  >
                    Jobs
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/Browse"
                    activeClassName="active"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#F83002] border-b-[1.5px] border-[#F83002] "
                        : "text-black  "
                    }
                  >
                    Browse
                  </NavLink>
                </li>
              </ul>
            </>
          )}

          {!user ? (
            <div className="flex gap-4">
              <Link to={"/Login"}>
                <Button variant="outline" className=" rounded-[7px] ml-5">
                  Login
                </Button>
              </Link>
              <Link to={"/signup"}>
                {" "}
                <Button className="text-white rounded-[7px] bg-black hover:bg-gray-800">
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="ml-5 cursor-pointer">
                  <AvatarImage
                    className="border"
                    src={
                      user?.profile?.profilePhoto
                        ? user.profile.profilePhoto
                        : "https://media.istockphoto.com/id/1451587807/vector/user-profile-icon-vector-avatar-or-person-icon-profile-picture-portrait-symbol-vector.jpg?s=612x612&w=0&k=20&c=yDJ4ITX1cHMh25Lt1vI1zBn2cAKKAlByHBvPJ8gEiIg="
                    }
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="bg-white w-80">
                <div className="flex gap-4 space-y-0">
                  <Avatar>
                    <AvatarImage
                      className="border"
                      src={
                        user?.profile?.profilePhoto
                          ? user.profile.profilePhoto
                          : "https://media.istockphoto.com/id/1451587807/vector/user-profile-icon-vector-avatar-or-person-icon-profile-picture-portrait-symbol-vector.jpg?s=612x612&w=0&k=20&c=yDJ4ITX1cHMh25Lt1vI1zBn2cAKKAlByHBvPJ8gEiIg="
                      }
                    />
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-1xl">{user?.fullname}</h4>
                    <p className="text-sm text-gray-500 text-muted-foreground">
                      {user?.profile?.bio}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-0 my-4 ">
                  {user?.role == "student" ? (
                    <div className="flex items-center cursor-pointer">
                      <User2 />
                      <Button variant="link">
                        <Link to="/Profile">View Profile</Link>
                      </Button>
                    </div>
                  ) : (
                    ""
                  )}
                  <div className="flex items-center cursor-pointer ">
                    <LogOut />
                    <Button variant="link" onClick={logout}>
                      Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
