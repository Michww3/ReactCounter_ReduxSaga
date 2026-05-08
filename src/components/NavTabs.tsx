import React from "react";
import { Tabs, Tab, Box } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export default function NavTabs() {
  const location = useLocation();
  const navigate = useNavigate();

  let tabValue: number | false;
  if (location.pathname === "/about") tabValue = 0;
  else if (location.pathname === "/counters") tabValue = 1;
  else if (location.pathname === "/login") tabValue = 2;
  else if (location.pathname === "/login-redux") tabValue = 3;
  else if (location.pathname === "/login-formik") tabValue = 4;
  else if (location.pathname === "/get-activity-saga") tabValue = 5;
  else if (location.pathname === "/") tabValue = false;
  else tabValue = -1;

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    if (newValue === 0) navigate("/about");
    if (newValue === 1) navigate("/counters");
    if (newValue === 2) navigate("/login");
    if (newValue === 3) navigate("/login-redux");
    if (newValue === 4) navigate("/login-formik");
    if (newValue === 5) navigate("/get-activity-saga");
  };

  if (tabValue === -1) return null;

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Tabs value={tabValue} onChange={handleChange}>
        <Tab label="О нас" />
        <Tab label="Счетчики" />
        <Tab label="Войти" />
        <Tab label="Войти (Redux)" />
        <Tab label="Войти (Formik)" />
        <Tab label="Получить новую активность" />
      </Tabs>
    </Box>
  );
}