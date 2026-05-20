import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton
} from "@mui/material";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFileAlt
} from "react-icons/fa";

function Footer() {
  return (
    <Box
      sx={{
        background: "#0F172A",
        color: "#fff",
        mt: 10,
        pt: 6,
        pb: 3
      }}
    >
      <Container maxWidth="lg">

        <Grid container spacing={5}>

          {/* Logo + Intro */}

          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 2
              }}
            >
              <FaFileAlt size={30} />

              <Typography
                variant="h6"
                sx={{
                  ml: 1,
                  fontWeight: "bold"
                }}
              >
                Resume Builder
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "#94A3B8",
                lineHeight: 1.8
              }}
            >
              Create professional resumes in minutes
              with AI-powered skills and smart resume
              generation.
            </Typography>
          </Grid>


          {/* Quick Links */}

          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                fontWeight: "bold"
              }}
            >
              Quick Links
            </Typography>

            <Typography sx={{mb:1}}>
              Home
            </Typography>

            <Typography sx={{mb:1}}>
              Resume Builder
            </Typography>

            <Typography sx={{mb:1}}>
              Download History
            </Typography>
          </Grid>


          {/* Contact */}

          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                mb:2,
                fontWeight:"bold"
              }}
            >
              Connect
            </Typography>

            <Typography
              sx={{
                color:"#94A3B8",
                mb:2
              }}
            >
              rbuilder@gmail.com
            </Typography>

            <Box>

              <IconButton sx={{color:"white"}}>
                <FaGithub />
              </IconButton>

              <IconButton sx={{color:"white"}}>
                <FaLinkedin />
              </IconButton>

              <IconButton sx={{color:"white"}}>
                <FaInstagram />
              </IconButton>

            </Box>

          </Grid>

        </Grid>


        {/* Bottom line */}

        <Box
          sx={{
            borderTop:"1px solid rgba(255,255,255,.1)",
            mt:5,
            pt:3,
            textAlign:"center"
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color:"#94A3B8"
            }}
          >
            © {new Date().getFullYear()} Resume Builder • Built by Rijin
          </Typography>
        </Box>

      </Container>
    </Box>
  );
}

export default Footer;