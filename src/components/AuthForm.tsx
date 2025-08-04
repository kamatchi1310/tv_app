import React from "react";
import { TextField, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

type Field = {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

type Props = {
  title: string;
  submitText: string;
  fields: Field[];
  onSubmit: (e: React.FormEvent) => void;
};

const AuthForm: React.FC<Props> = ({ title, submitText, fields, onSubmit }) => {
  const hasNameField = fields.some((field) => field.name === "name");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-80">
        <Typography variant="h5" className="mb-4 text-center">
          {title}
        </Typography>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {fields.map((field) => (
            <TextField
              key={field.name}
              label={field.label}
              type={field.type}
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              required
            />
          ))}
          <Button variant="contained" type="submit">
            {submitText}
          </Button>
        </form>
      </div>
      {!hasNameField ? (
        <Typography variant="body2" className="text-center pt-5">
          Didn't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </Typography>
      ) : (
        <Typography variant="body2" className="text-center pt-5">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Log In
          </Link>
        </Typography>
      )}
    </div>
  );
};

export default AuthForm;
