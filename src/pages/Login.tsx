import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import axiosInstance from "../api/axiosInstance";
import ErrorDialog from "../components/ErrorDialog";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [openError, setOpenError] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("/auth/login", form);
      localStorage.setItem("User", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err: any) {
      setOpenError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <AuthForm
        title="Login"
        submitText="Sign In"
        onSubmit={handleLogin}
        fields={[
          {
            label: "Email",
            name: "email",
            type: "email",
            value: form.email,
            onChange: handleChange,
          },
          {
            label: "Password",
            name: "password",
            type: "password",
            value: form.password,
            onChange: handleChange,
          },
        ]}
      />
      <ErrorDialog
        open={Boolean(openError)}
        onClose={() => setOpenError("")}
        message={openError}
      />
    </>
  );
};

export default Login;
