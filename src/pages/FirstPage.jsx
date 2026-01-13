import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';


function FirstPage() {
    return (
        <div>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" sx={{backgroundColor:'brown'}}>
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >

                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            <Link className='text-white text-decoration-none' >ExpenseTracker</Link>
                        </Typography>
                        <Button color="inherit">Login</Button>
                    </Toolbar>
                </AppBar>
            </Box>

            <section style={{ height: '100vh' }} className="container d-flex justify-content-center align-items-center">
                <div className="text-center">
                    <h2>Calculate Your Expenses</h2>
                    <Link to="/trackerpage"className="btn text-white"style={{ backgroundColor: 'Brown' }}> Check Expense</Link>
                </div>
            </section>

        </div>
    )
}

export default FirstPage