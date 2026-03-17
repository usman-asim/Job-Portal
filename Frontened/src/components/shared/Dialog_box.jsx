import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { useDispatch, useSelector } from "react-redux";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "@/utils/apis";
import { setuser } from "@/redux/authslice";

const Dialog_box = ({ open, setOpen }) => {
  const { user } = useSelector((store) => store.auth);
  const [aoading, setaoading] = useState(false); // Renamed from aoading to loading

  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills.map((skill) => skill) || "",
    file: user?.profile?.resume || ""  });

  const dispatch = useDispatch();

  const submithandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setaoading(true);

      const res = await axios.post(
        `${USER_API_END_POINT}/updateprofile`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setuser(res.data.user));
        toast.success(res.data.message);
      
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setaoading(false);
      setOpen(false); // Close the dialog in the finally block
    }
  };
  return (
    <div>
      <Dialog open={open}>
        <DialogContent
          className="bg-white"
          onInteractOutside={() => setOpen(false)}
        >
          <DialogHeader>
            <DialogTitle>Update Profile</DialogTitle>
          </DialogHeader>

          <form action="" onSubmit={submithandler}>
            <div className="flex flex-col gap-2">
              <div className="flex flex-row items-center justify-between">
                <Label>Full Name</Label>
                <input
                  type="text"
                  name="fullname"
                  id="fullname"
                  value={input.fullname}
                  onChange={(e) => {
                    setInput({ ...input, fullname: e.target.value });
                  }}
                  className="w-[84%] h-10 border-2"
                />
              </div>
              <div className="flex flex-row items-center justify-between">
                <Label className="">Email</Label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  onChange={(e) => {
                    setInput({ ...input, email: e.target.value });
                  }}
                  value={input.email}
                  className="w-[84%] h-10 border-2"
                />
              </div>
              <div className="flex flex-row items-center justify-between">
                <Label>Number</Label>
                <input
                  type="number"
                  name="phoneNumber"
                  id="phoneNumber"
                  onChange={(e) => {
                    setInput({ ...input, phoneNumber: e.target.value });
                  }}
                  value={input.phoneNumber}
                  className="w-[84%] h-10 border-2"
                />
              </div>

              <div className="flex flex-row items-center justify-between">
                <Label>Bio</Label>
                <input
                  type="text"
                  name="bio"
                  id="bio"
                  onChange={(e) => {
                    setInput({ ...input, bio: e.target.value });
                  }}
                  value={input.bio}
                  className="w-[84%] h-10 border-2"
                />
              </div>
              <div className="flex flex-row items-center justify-between">
                <Label>Skills</Label>
                <input
                  type="text"
                  name="skills"
                  id="skills"
                  onChange={(e) => {
                    setInput({ ...input, skills: e.target.value });
                  }}
                  value={input.skills}
                  className="w-[84%] h-10 border-2"
                />
              </div>
              <div className="flex flex-row items-center justify-between">
                <Label>Resume</Label>
                <input
                  type="file"
                  name="file"
                  id="file"
                  onChange={(e) => {
                    setInput({ ...input, file: e.target.files?.[0] });
                }}
                 
                  className="w-[84%] h-10 border-2 "
                />
              </div>
              <DialogFooter>
                {aoading ? (
                  <Button className="items-center justify-center w-full my-4 text-center">
                    <Loader2 className="mr-4 h-[5%]  w-[5%] animate-spin text-center items-center justify-center" />
                    Please wait
                  </Button>
                ) : (
                  <button
                    className="w-[100%] bg-black text-white"
                    type="submit"
                  >
                    Update
                  </button>
                )}
              </DialogFooter>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dialog_box;
