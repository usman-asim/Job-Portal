import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../shared/Navbar";
import { ArrowLeft, Icon, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { use } from "react";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/apis";
import { toast } from "sonner";
import { setsinglecompany } from "@/redux/Company_slice";
import { useSelector } from "react-redux";
import useGetCompanyById from "../hooks/Use_Get_companyby_id";

const Company_setup = () => {
  const params = useParams();
  const Navigate = useNavigate();
  const companyId = params.id;
  useGetCompanyById(companyId);
  // const userid=user._id
  const navigatetoadmincomanie = () => {
    Navigate("/Companies");
  };
  const { singlecompany } = useSelector((store) => store.company);

  const [loading, setloading] = useState(false);

  const [input, setinput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: "",
  });
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setinput({ ...input, file });
  };
  const submithandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setloading(true);
      const res = await axios.put(
        `${COMPANY_API_END_POINT}/updatecompany/${params.id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);

      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    setinput({
      name: singlecompany.name || "",
      description: singlecompany.description || "",
      website: singlecompany.website || "",
      location: singlecompany.location || "",
      file: singlecompany.file || "",
    });
  }, [singlecompany]);

  return (
    <div>
      <Navbar></Navbar>
      <div className=" ml-72">
        <div className="flex items-center mt-10 gap-7 ">
          <Button
            variant="outline"
            className="text-[22px] bg-black text-white  px-4 py-4"
            onClick={navigatetoadmincomanie}
          >
            <ArrowLeft className="w-20 h-20" /> <span>Back</span>
          </Button>
          <h1 className="ml-3 text-2xl font-bold">Company Setup</h1>
        </div>
        <form action="" onSubmit={submithandler}>
          <div className=" grid grid-cols-2 gap-4 mt-10 w-[50%]  p-12 border-4">
            <div className=" w-[80%] flex flex-col">
              <Label>Company name</Label>
              <input
                className="border-2"
                type="text"
                name="name"
                placeholder="Microsoft  etc"
                value={input.name}
                onChange={(e) => setinput({ ...input, name: e.target.value })}
              />
            </div>
            <div className=" w-[80%] flex flex-col">
              <Label>Description</Label>
              <input
                type="text"
                name="description"
                className="border-2"
                placeholder="Description"
                value={input.description}
                onChange={(e) =>
                  setinput({ ...input, description: e.target.value })
                }
              />
            </div>
            <div className=" w-[80%] flex flex-col ">
              <Label>Website</Label>
              <input
                type="text"
                name="website"
                placeholder="http://company.com"
                value={input.website}
                onChange={(e) =>
                  setinput({ ...input, website: e.target.value })
                }
                className="border-2"
              />
            </div>
            <div className=" w-[80%] flex flex-col">
              <Label>Location</Label>
              <input
                type="text"
                name="location"
                className="border-2"
                placeholder="Lahore"
                value={input.location}
                onChange={(e) =>
                  setinput({ ...input, location: e.target.value })
                }
              />
            </div>
            <div className=" w-[80%] flex flex-col ">
              <Label>Logo</Label>
              <input
                type="file"
                name="file"
                className=""
                placeholder="/image.jpg"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
          </div>
          <div className="w-[50%] h-20 p-10">
            {loading ? (
              <Button className="items-center justify-center w-full my-4 text-center">
                <Loader2 className="mr-4 h-[5%]  w-[5%] animate-spin text-center items-center justify-center" />{" "}
                Please wait{" "}
              </Button>
            ) : (
              <button className="w-[100%] bg-black text-white" type="submit">
                Signup
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Company_setup;
