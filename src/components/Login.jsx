import React, { useState } from 'react'
import logo1 from '../assets/logo1.png'
import logo2 from '../assets/logo2.png'
import loginlogo from '../assets/login.png'
import { TextField, Button, Box, Typography, Link, Paper } from "@mui/material";
import axios from "axios";
import { useForm } from 'react-hook-form';

const Login = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    const [captchaValue, setCaptchaValue] = useState("k7cxge");
    const [userCaptcha, setUserCaptcha] = useState("");


    const onSubmit = async (data) => {
        if (userCaptcha !== captchaValue) {
            alert("Invalid Captcha");
            return;
        }


        try {
            const response = await axios.post("/api/login", data);
            console.log(response.data);
            alert("Login successful!");
        } catch (error) {
            console.error(error);
            alert("Login failed!");
        }
    };


    return (
        <div className='min-h-screen bg-white px-4 sticky'>
            {/* Header */}
            <div className="flex justify-between">
                <div className="mt-3 ml-3">
                    <img
                        src={logo1}
                        alt="Logo1"
                        style={{ width: "max(20vw, 12px)" }}
                    />
                </div>
                <div className="mt-2">
                    <p className='text-2xl font-semibold text-blue-500'>
                        <Link to={'/'} className='cursor-pointer no-underline'>An Online Mircodata <br />Library</Link>
                    </p>
                </div>
                <div className="mt-3 mr-3">
                    <img
                        src={logo2}
                        alt="Logo2"
                        style={{ width: "max(20vw, 12px)" }}
                    />
                </div>
            </div>
            <div className='flex justify-center w-full rounded-lg bg-blue-900 text-center color-white text-white text-xl font-semibold sticky'>
                <img src={loginlogo} alt="" className='w-10 h-10 rounded-full mt-0.5' />
                <nav className='bg-transparent'>
                    <select className='bg-blue-900 text-white p-2 focus:outline-none hover:bg-gray-300 hover:text-black ml-1'>
                        <option value="login">Login</option>
                    </select>
                </nav>
            </div>

            {/*Login Form */}

            <Box sx={{ display: "flex", justifyContent: "center", mt: 5, boxShadow: "20px" }}>
                <Paper elevation={3} sx={{ p: 4, width: 350, textAlign: "center" }}>
                    <Typography variant="h5" sx={{ display: "flex", mb: 2, fontWeight: "bold", justifyContent: "start" }}>Log in</Typography>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <TextField
                            label="Email Address"
                            fullWidth
                            variant="outlined"
                            sx={{ mb: 2 }}
                            {...register("email", { required: "Email is required" })}
                            error={!!errors.email}
                            helperText={errors.email?.message}
                        />

                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            variant="outlined"
                            sx={{ mb: 2 }}
                            {...register("password", { required: "Password is required" })}
                            error={!!errors.password}
                            helperText={errors.password?.message}
                        />

                        {/* Captcha Section */}
                        <Box sx={{ border: "1px solid #ccc", p: 1, mb: 2, display: "inline-block" }}>
                            <Typography variant="h6" sx={{ fontFamily: "monospace" }}>{captchaValue}</Typography>
                        </Box>
                        <TextField
                            label="Type the text in the box"
                            fullWidth
                            variant="outlined"
                            sx={{ mb: 2 }}
                            value={userCaptcha}
                            onChange={(e) => setUserCaptcha(e.target.value)}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            sx={{ backgroundColor: "#0056A4", mb: 2 }}
                        >
                            Login
                        </Button>
                    </form>

                    <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
                        <Link href="/register" underline="hover">Register</Link>
                        <Link href="/forgot-password" underline="hover">Forgot password</Link>
                    </Box>

                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Information you provide by registering or login to our catalog will be used in compliance with the terms of the NSO's Privacy Policy.
                    </Typography>
                </Paper>
            </Box>
        </div>
    )
}

export default Login
