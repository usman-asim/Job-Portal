import mongoose from "mongoose";
const dbconnect = async()=>{
    try{
await mongoose.connect(process.env.MONGODB_URL)


console.log("connect to db.js file database")
    }catch(error){
        console.error("error in db.js file", error.message);
    }

};
export default dbconnect;

