import { AppBar, Box, Button, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function Header() {


    const intro = 'A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews.'


    return (
        <div>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >

                            <img width={'50px'} src="https://play-lh.googleusercontent.com/8DEK3e2zMKs3DzSGttWJieiVRgtB67BtdwLwBgeXBDVepXcIjpSn9_Kk2YqAQUxnbRFn=w240-h480-rw" alt="" />

                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                           <Link to={'/'} style={{color:"white", textDecoration:"none" }} > Resume-Builder</Link>
                        </Typography>
                        <Tooltip title={intro}>
                            <Button color="inherit">About</Button>
                            </Tooltip>
                    </Toolbar>
                </AppBar>
            </Box>
        </div>
    )
}

export default Header
