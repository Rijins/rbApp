import React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import jobType from "../assets/jobRole.json"
import jobSkills from "../assets/jobSkills.json"
import summaries from "../assets/summaries.json"
import Swal from 'sweetalert2'
import { addResumeAPI } from "../services/allAPI";

function Steps({ resumeData, setResumeData,setFinish,setResumeId }) {
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education Details",
    "Review & Submit"
  ];
  console.log(resumeData)
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  // Generate summary and skills
  const generateAI = () => {
    setResumeData({ ...resumeData, skills: jobSkills[resumeData.job], summary: summaries[resumeData.job] })
    handleNext()
  }

  // addResume


  const renderStep = (step) => {
    switch (step) {
      case 0:
        return (
          <div>
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField label="Full Name" variant="standard" value={resumeData.fullname} onChange={e => setResumeData({ ...resumeData, fullname: e.target.value })} />
              <TextField label="Location" variant="standard" value={resumeData.location} onChange={e => setResumeData({ ...resumeData, location: e.target.value })} />
              <FormControl fullWidth>
                <InputLabel>Choose Job Title</InputLabel>
                <Select defaultValue={''} label="Job" value={resumeData.job} onChange={e => setResumeData({ ...resumeData, job: e.target.value })}>
                  {
                    jobType.jobRoles.map(role => (
                      <MenuItem value={role} key={role} >{role}</MenuItem>
                    ))
                  }
                </Select>
              </FormControl>
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField label="E-mail" variant="standard" value={resumeData.email} onChange={e => setResumeData({ ...resumeData, email: e.target.value })} />
              <TextField label="Phone Number" variant="standard" value={resumeData.phone} onChange={e => setResumeData({ ...resumeData, phone: e.target.value })} />
              <TextField label="GitHub Profile Link" variant="standard" value={resumeData.github} onChange={e => setResumeData({ ...resumeData, github: e.target.value })} />
              <TextField label="Linkedin Profile Link" variant="standard" value={resumeData.linkdin} onChange={e => setResumeData({ ...resumeData, linkdin: e.target.value })} />
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Education Details</h3>
            <div className="d-flex row p-3">
              <TextField label="Degree" variant="standard" value={resumeData.degree} onChange={e => setResumeData({ ...resumeData, degree: e.target.value })} />
              <TextField label="University" variant="standard" value={resumeData.university} onChange={e => setResumeData({ ...resumeData, university: e.target.value })} />
              <TextField label="Year of Passout" variant="standard" value={resumeData.passOut} onChange={e => setResumeData({ ...resumeData, passOut: e.target.value })} />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <p>
              Our AI will generate Skills & Summary according to your job role.
              Click the <b>Generate AI Skill & Summary</b> button to proceed
            </p>
          </div>
        );

      default:
        return null;
    }
  };


  // add resume

  const handleAddResume = async () => {
    const { fullname, location, job, email, phone, github, linkdin, degree, university, passOut, skills, summary } = resumeData

    if (fullname && location && job && email && phone && github && linkdin && degree && university && passOut && skills.length > 0 && summary) {

      const result = await addResumeAPI(resumeData)
      console.log(result);
      if (result.status == 201) {
        // alert("resume Created successfully")
        Swal.fire({
          title:  "resume Created successfully",
          icon: "success",
          draggable: true
        });
        setFinish(true)
        setResumeId(result.data.id)
      } else {
        console.log(result);

      }

    } else {
      alert("Please fill form completely")
    }
  }



  return (
    <Box sx={{ width: "100%", mt: 4 }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === steps.length ? (
        <>
          <Typography sx={{ mt: 3, mb: 2 }}>
            All steps completed
          </Typography>

          <Box sx={{ display: "flex", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleAddResume}>Finish</Button>
          </Box>
        </>
      ) : (
        <>
          <Typography sx={{ mt: 3, mb: 2 }}>
            Step {activeStep + 1}
          </Typography>

          <Box>{renderStep(activeStep)}</Box>

          <Box sx={{ display: "flex", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>

            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button onClick={generateAI}>Generate AI Skills & Summary</Button>
            ) : (
              <Button onClick={handleNext}>Next</Button>
            )}
          </Box>
        </>
      )}
    </Box>
  );
}

export default Steps;