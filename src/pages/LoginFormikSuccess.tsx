import React from "react";
import LoginSuccess from "../components/LoginSuccess";
import { useSelector } from "react-redux";
import { RootState } from "../store";

export default function LoginFormikSuccess() {
    const login = useSelector((state: RootState) => state.login);
    return <LoginSuccess email={login.email} password={login.password} />;
}