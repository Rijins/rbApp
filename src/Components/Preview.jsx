import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material'
import React, { useState } from 'react'
import { FaFileDownload, FaHistory } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Edit from './Edit'
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { addDownloadHistoryAPI } from '../services/allAPI'

function Preview({ resumeData, finish, resumeId, setResumeData }) {
  console.log(resumeId);


  const [downloadStatus, setDownloadStatus] = useState(false)


  const downloadCV = async () => {
    // get elemnt to take a screen shot
    const input = document.getElementById('result')
    const canvas = await html2canvas(input, { scale: 2 })
    const imgUrl = canvas.toDataURL('image/png')

    const pdf = new jsPDF()
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')

    // date and time
    const localTimeDate = new Date()
    const timeStamp = `${localTimeDate.toLocaleDateString()},${localTimeDate.toLocaleTimeString()},`

    // api call

    try {
      const result = await addDownloadHistoryAPI({ ...resumeData, imgUrl, timeStamp })
      console.log(result);
      setDownloadStatus(true)


    } catch (err) {
      console.log(err);

    }

  }



  return (
    <div>
      {finish && <div className="d-flex justify-content-end align-items-center">
        {/* Download */}
        <Button onClick={downloadCV} className='btn fs-3 text-primary'><FaFileDownload /></Button>
        {/* Edit */}
        <div><Edit resumeId={resumeId} setUpdateResume={setResumeData} /></div>
        {/* History */}
        {downloadStatus && <Link to={'/history'} className='btn fs-3 text-primary'><FaHistory /></Link>}
        {/* Back */}
        <Link to={'/resume-generator'} className='btn text-primary'>Back</Link>
      </div>}
      <Box>
        <Paper elevation={5} id='result'>
          <div className="w-100 p-5">
            <h2>{resumeData.fullname}</h2>
            <p className="fs-6 lh-1">Phone: {resumeData.phone}</p>
            <p className="fs-6 lh-1">Email: {resumeData.email}</p>
            <p className="fs-6 lh-1">Linkedin: <a href={resumeData.linkdin}>{resumeData.linkdin}</a></p>
            <p className="fs-6 lh-1">Github: <a href={resumeData.github}>{resumeData.github}</a></p>
            <p className="fs-6 lh-1">Location: {resumeData.location}</p>
            <Divider className='bg-dark my-3' />
            <h4>Professional Summary</h4>
            <p>{resumeData.summary}</p>
            <Divider className='bg-dark' />
            <h4 className='mt-3'>Technical SKills</h4>
            {/* duplicate according to user skill */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "15px"
              }}
            >
              {
                resumeData?.skills?.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "8px 14px",
                      border: "1px solid #D1D5DB",
                      borderRadius: "6px",
                      fontSize: "14px",
                      background: "#F8FAFC",
                      color: "#334155",
                      fontWeight: "500"
                    }}
                  >
                    {item}
                  </div>
                ))
              }
            </div>
            <Divider className='bg-dark my-3' />
            <h4>Education</h4>
            <p className='fs-6 lh-1'>Bachelor's Degree in <b>{resumeData.degree}</b></p>
            <p className='fs-6 lh-1'>University/College Name : {resumeData.university}</p>
            <p className='fs-6 lh-1'>Year of Graduation : {resumeData.passOut}</p>
          </div>
        </Paper>
      </Box>
    </div>
  )
}

export default Preview