import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {

    //Get token from cookie
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Please Login first"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }catch(error){
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}

export default authMiddleware