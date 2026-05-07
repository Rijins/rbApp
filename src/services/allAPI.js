import commonApi from "./commonApi"
import { server_url } from "./server_url"


// addResumeApi
export const addResumeAPI=async(resumeData)=>{
    return await commonApi('POST',`${server_url}/resumes`,resumeData)
}



// getResumeApi
export const getResumeAPI=async(id)=>{
    return await commonApi('GET',`${server_url}/resumes/${id}`,{})
}


// editResumeApi
export const editResumeAPI=async(id,resumeData)=>{
    return await commonApi('PUT',`${server_url}/resumes/${id}`,resumeData)
}


// addDownloadhistoryApi
export const addDownloadHistoryAPI=async(resumeData)=>{
    return await commonApi('POST',`${server_url}/downloads`,resumeData)
}


// getDownloadsApi
export const getDwonloadsAPI=async()=>{
    return await commonApi('GET',`${server_url}/downloads`,{})
}

// deleteDownloadsApi
export const deleteDownloadsAPI=async(id)=>{
    return await commonApi('DELETE',`${server_url}/downloads/${id}`,{})
}

