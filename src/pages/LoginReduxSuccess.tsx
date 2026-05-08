import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import LoginSuccess from "../components/LoginSuccess";

export default function LoginReduxSuccess() {
    const { email, password } = useSelector((state: RootState) => state.login);
    return <LoginSuccess email={email} password={password} />;
}