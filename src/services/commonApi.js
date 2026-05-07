import axios from "axios";

const commonApi=async(httpMethod,url,reqBody)=>{
    const reqConfig={
        method:httpMethod,
        url,
        data:reqBody
    }


    try{

        const response =await axios(reqConfig)
        return response

    }catch(err){

        throw err

    }

    
}

export default commonApi