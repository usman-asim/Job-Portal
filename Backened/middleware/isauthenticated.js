import jwt from "jsonwebtoken"
const isauthenticated=async (req,res,next)=>{
    try{
const token=req.cookies.token;
if(!token){
    return res.status(401).json({
        message:"user not authoried",
        success:false
    })
}
const decodes= await jwt.verify(token,process.env.SECRET_KEY)
if(!decodes){
    
        return res.status(401).json({

        message:"invalid token",
        success:false
        
    })
}
req.id=decodes.userid
next()
    }
    catch(error){
        console.log(error)
    }
}
export default isauthenticated