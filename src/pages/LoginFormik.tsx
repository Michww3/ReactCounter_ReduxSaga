import React from "react";
import { useFormik } from "formik";
import { Box, Button, TextField, Typography } from "@mui/material";
import { validateEmail, validatePassword } from "../utils/validations";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setEmail, setPassword } from "../store/loginRedux/slice";

export default function LoginFormik() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },

    validate: (values) => {
      const errors: { email?: string; password?: string } = {};

      const emailError = validateEmail(values.email);
      const passwordError = validatePassword(values.password);

      if (emailError) errors.email = emailError;
      if (passwordError) errors.password = passwordError;

      return errors;
    },

    onSubmit: (values) => {
      dispatch(setEmail(values.email));
      dispatch(setPassword(values.password));

      navigate("/login-formik/success");
    }
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") formik.handleSubmit();
  };

  return (
    <Box sx={{ p: 3 }} onKeyDown={handleKeyDown}>
      <Typography variant="h4">Login Formik</Typography>

      <TextField
        label="Email"
        fullWidth
        margin="normal"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={!!(formik.touched.email && formik.errors.email)}
        helperText={formik.touched.email ? formik.errors.email : ""}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        name="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={!!(formik.touched.password && formik.errors.password)}
        helperText={formik.touched.password ? formik.errors.password : ""}
      />

      <Button
        variant="contained"
        onClick={() => {
          formik.setTouched({ email: true, password: true });
          formik.handleSubmit();
        }}
        disabled={!formik.isValid}
      >
        Войти
      </Button>

      <Box sx={{ mt: 3 }}>
        <Typography>Email: {formik.values.email}</Typography>
        <Typography>Password: {formik.values.password}</Typography>
      </Box>
    </Box>
  );
}