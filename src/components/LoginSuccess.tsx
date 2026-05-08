import React from "react";
import { Box, Typography } from "@mui/material";

type Props = {
  email: string;
  password: string;
};

export default function LoginSuccess({ email, password }: Props) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">Успешный вход</Typography>
      <Typography>Email: {email}</Typography>
      <Typography>Password: {password}</Typography>
    </Box>
  );
}