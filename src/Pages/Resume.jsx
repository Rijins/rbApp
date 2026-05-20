import React from "react";
import { Link } from "react-router-dom";
import { Button, Paper } from "@mui/material";
import { FaFileAlt } from "react-icons/fa";
import { LiaFileDownloadSolid } from "react-icons/lia";

function Resume() {
  return (
    <div
      className="container"
      style={{
        minHeight: "80vh",
        paddingTop: "60px"
      }}
    >
      <h1
        className="text-center mb-5"
        style={{
          fontWeight: "bold"
        }}
      >
        Create a Job-Winning Resume
      </h1>

      <div className="row g-4">

        <div className="col-md-6">
          <Paper
            elevation={4}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: "20px",
              height: "100%"
            }}
          >
            <FaFileAlt
              size={60}
              color="#1976d2"
            />

            <h3 className="mt-4">
              Add Your Information
            </h3>

            <p>
              Enter your details and let AI help
              build a professional resume.
            </p>

            <h5>Step 1</h5>

          </Paper>
        </div>

        <div className="col-md-6">
          <Paper
            elevation={4}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: "20px",
              height: "100%"
            }}
          >
            <LiaFileDownloadSolid
              size={60}
              color="#e53935"
            />

            <h3 className="mt-4">
              Download Resume
            </h3>

            <p>
              Download instantly and start applying.
            </p>

            <h5>Step 2</h5>

          </Paper>
        </div>

      </div>

      <div className="text-center mt-5">
        <Link to="/form">
          <Button
            variant="contained"
            sx={{
              px:5,
              py:1.5,
              borderRadius:"30px",
              fontSize:"16px"
            }}
          >
            Get Started
          </Button>
        </Link>
      </div>

    </div>
  );
}

export default Resume;