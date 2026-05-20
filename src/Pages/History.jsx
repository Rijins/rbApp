import { Box, Button, Paper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { MdDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { deleteDownloadsAPI, getDwonloadsAPI } from '../services/allAPI'

function History() {

  const [resume, setResume] = useState([])


  useEffect(() => {
    getDownloads()
  }, [])


  const getDownloads = async () => {
    try {
      const result = await getDwonloadsAPI()
      console.log(result);
      setResume(result.data)

    } catch (err) {
      console.log(err);

    }
  }

  // console.log(resume);


  const removeHistory = async (id) => {
    try {
      const result = await deleteDownloadsAPI(id)
      console.log(result);
      getDownloads()


    } catch (err) {
      console.log(err);

    }
  }




  return (
    <div>
      <div>
        <h1 className='text-center mt-5'>Download Resume History</h1>
        <Link to={'/'} style={{ marginTop: "-50px" }} className='float-end me-5'>Back</Link>
        <Box component="section" className='container-fluid'>
          <div className="row">
            {resume?.length > 0 ? resume.map((item, index) => (
              <div className="col-md-4" key={index}>
                <Paper elevation={3} sx={{ my: 5, p: 5, textAlign: "center" }}>
                  <div className="d-flex align-items-center justify-content-evenly">
                    <h6>Review At:{item?.timeStamp}<br /></h6>
                    <Button onClick={() => removeHistory(item?.id)} className='btn text-danger fs-4 ms-5'><MdDelete /></Button>
                  </div>
                  <div className="border rounded p-3">
                    <img className='img-fluid' src={item?.imgUrl} alt="resume" />
                  </div>
                </Paper>
              </div>
            )) :
              <div
                className="d-flex justify-content-center align-items-center"
                style={{
                  minHeight: "60vh"
                }}
              >
                <Paper
                  elevation={4}
                  sx={{
                    p: 6,
                    borderRadius: "20px",
                    textAlign: "center",
                    maxWidth: "500px",
                    width: "100%",
                    background: "#fff"
                  }}
                >
                  <div
                    style={{
                      fontSize: "70px",
                      marginBottom: "20px"
                    }}
                  >
                    📄
                  </div>

                  <h3
                    style={{
                      fontWeight: "bold",
                      marginBottom: "10px"
                    }}
                  >
                    No Resume History Yet
                  </h3>

                  <p
                    style={{
                      color: "#64748B",
                      marginBottom: "25px"
                    }}
                  >
                    Your downloaded resumes will appear here.
                    Create and download your first resume to
                    start building your history.
                  </p>

                  <Link to="/resume-generator">
                    <Button
                      variant="contained"
                      sx={{
                        borderRadius: "30px",
                        px: 4,
                        py: 1
                      }}
                    >
                      Create Resume
                    </Button>
                  </Link>

                </Paper>
              </div>}
          </div>
        </Box>
      </div>
    </div>
  )
}

export default History