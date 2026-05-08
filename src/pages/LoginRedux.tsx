import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { setEmail, setPassword } from "../store/loginRedux/slice";
import { validateEmail, validatePassword } from "../utils/validations";
import { useNavigate } from "react-router-dom";


export default function LoginRedux() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { email, password } = useSelector((state: RootState) => state.login);

    const [touched, setTouched] = useState({
        email: false,
        password: false
    });

    const emailError = touched.email ? validateEmail(email) : null;
    const passwordError = touched.password ? validatePassword(password) : null;

    const isValid = !validateEmail(email) && !validatePassword(password);

    const handleSubmit = () => {
        setTouched({ email: true, password: true });

        if (!isValid) return;

        navigate("/login-redux/success");
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSubmit();
    };

    return (
        <Box sx={{ p: 3 }} onKeyDown={handleKeyDown}>
            <Typography variant="h4">Login Redux</Typography>

            <TextField
                label="Email"
                fullWidth
                margin="normal"
                value={email}
                error={!!emailError}
                helperText={emailError}
                onChange={(e) => dispatch(setEmail(e.target.value))}
                onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
            />

            <TextField
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                value={password}
                error={!!passwordError}
                helperText={passwordError}
                onChange={(e) => dispatch(setPassword(e.target.value))}
                onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
            />

            <Button variant="contained" onClick={handleSubmit}>
                Войти
            </Button>

            <Box sx={{ mt: 3 }}>
                <Typography>Email: {email}</Typography>
                <Typography>Password: {password}</Typography>
            </Box>
        </Box>
    );
}