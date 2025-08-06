import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper, Stack } from "@mui/material";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Name:", form.name);
        console.log("Email:", form.email);
        console.log("Password:", form.password);

        try {
            const res = await axios.post("http://localhost:1337/api/bikes", {
                data: {
                    name: form.name,
                    email: form.email,
                    password: form.password,
                },
            });

            Swal.fire("Success 🎉", "Registration Successful", "success");
            toast.success("Welcome to Bike Info Portal 🚀");
            console.log("Response from Strapi:", res.data);

            setTimeout(() => {
                navigate("/login");
            }, 4000);

        } catch (err) {
            Swal.fire("Error ❌", "Registration Failed", "error");
            toast.error("Please check your details");
            console.error("Error:", err?.response?.data || err.message);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(120deg, #000000 0%, #434343 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 2,
            }}
        >
            <motion.div
                initial={{ rotateY: -90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ width: "100%", maxWidth: "450px" }}
            >
                <Paper
                    elevation={10}
                    sx={{
                        p: 5,
                        borderRadius: "30px",
                        background:
                            "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
                        backdropFilter: "blur(15px)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <Typography
                        variant="h4"
                        gutterBottom
                        sx={{
                            fontWeight: "bold",
                            background: "linear-gradient(90deg, #FFD700, #FFA500)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        🏍 Create Your Account
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2}>
                            <TextField
                                label="Full Name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                fullWidth
                                variant="outlined"
                                sx={{
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                }}
                            />
                            <TextField
                                label="Email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                fullWidth
                                variant="outlined"
                                sx={{
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                }}
                            />
                            <TextField
                                label="Password"
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                                fullWidth
                                variant="outlined"
                                sx={{
                                    input: { color: "white" },
                                    label: { color: "rgba(255,255,255,0.7)" },
                                }}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                sx={{
                                    mt: 2,
                                    py: 1.5,
                                    background: "linear-gradient(90deg, #ff8c00, #ff6a00)",
                                    borderRadius: "50px",
                                    fontWeight: "bold",
                                    fontSize: "1rem",
                                    "&:hover": {
                                        background: "linear-gradient(90deg, #ff6a00, #ff8c00)",
                                    },
                                }}
                                fullWidth
                            >
                                🚀 Register Now
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            </motion.div>
        </Box>
    );
}
