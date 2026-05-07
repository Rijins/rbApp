import React from "react";
import { Box, Container, Grid, Typography, Link } from "@mui/material";

function Footer() {
  return (
    <Box sx={{ bgcolor: "#1976d2", color: "white", py: 4, mt: 5 }}> <Container> <Grid container spacing={4}> <Grid item xs={12} md={4}> <Typography variant="h6">Resume-builder</Typography> 
 </Grid>


      <Grid item xs={12} md={4}>
        {/* <Typography variant="h6">Links</Typography> */}
        <Link href="#" color="inherit" display="block">Home</Link>
        <Link href="#" color="inherit" display="block">About</Link>
        <Link href="#" color="inherit" display="block">Services</Link>
        <Link href="#" color="inherit" display="block">Contact</Link>
      </Grid>

      <Grid item xs={12} md={4}>
        {/* <Typography variant="h6">Contact</Typography> */}
        <Typography>Email: example@gmail.com</Typography>
        <Typography>Phone: +91 12345 67890</Typography>
      </Grid>
    </Grid>

      <Box textAlign="center" mt={3}>
        <Typography variant="body2">
          © {new Date().getFullYear()} My Website
        </Typography>
      </Box>
    </Container>
    </Box>


  );
}

export default Footer;
