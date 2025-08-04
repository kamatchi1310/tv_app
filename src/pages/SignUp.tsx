import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import axiosInstance from "../api/axiosInstance";
import ErrorDialog from "../components/ErrorDialog";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [openError, setOpenError] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/auth/signup", form).then((res) => {
        setOpenError("Signup successful!");
        navigate("/");
      });
    } catch (err: any) {
      setOpenError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
      <AuthForm
        title="Sign Up"
        submitText="Create Account"
        onSubmit={handleSignup}
        fields={[
          {
            label: "Name",
            name: "name",
            type: "text",
            value: form.name,
            onChange: handleChange,
          },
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

export default Signup;
