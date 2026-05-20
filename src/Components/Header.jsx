import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { FaFileAlt } from "react-icons/fa";

function Header() {
  return (
    <AppBar
      position="sticky"
      sx={{
        background: "rgba(15,23,42,.95)",
        backdropFilter: "blur(20px)",
        boxShadow: "none",
        px: 2
      }}
    >
      <Toolbar>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexGrow: 1
          }}
        >
          <FaFileAlt size={30} />

          <Typography
            sx={{
              ml: 2,
              fontWeight: "bold",
              fontSize: "22px"
            }}
          >
            <Link
              to="/"
              style={{
                color: "white",
                textDecoration: "none"
              }}
            >
              Resume Builder
            </Link>
          </Typography>
        </Box>

        <Link to="/history">
          <Button
            sx={{
              color: "white",
              borderRadius: "30px"
            }}
          >
            History
          </Button>
        </Link>
      </Toolbar>
    </AppBar>
  );
}

export default Header;