import {ApiReponse} from "../utils/api-reponse.js"
import asyncHandler from "../utils/async-handler.js";
/**
const healthcheck = (req , res, next ) => {
    try{ 
    res.status(200).json(new ApiReponse(200, { message: 'Server is runnning'}))
    }catch(error){
        console.error("healthcheck failed")
        next(error)
    }
}
*/ 
// asynHandler wrap the try catch block 
const healthcheck = asyncHandler(async(req, res, next)=> {
    res.status(200).json(new ApiReponse(200, {message: 'Server is running'}))
})
export { healthcheck };