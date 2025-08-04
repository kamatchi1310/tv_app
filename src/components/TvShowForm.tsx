// components/TVShowForm.tsx
import { Button, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { TVShowFormValues } from "../types/tvshow";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface Props {
  initialValues: TVShowFormValues;
  onSubmit: (values: any) => void;
  isEdit?: boolean;
}

export const TVShowForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
}: Props) => {
  const [preview, setPreview] = useState<string | null>(null);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      type: Yup.string().required("Type is required"),
      director: Yup.string().required("Director is required"),
      budget: Yup.string()
        .matches(/^-?\d*\.?\d+$/, "Budget must be a number")
        .required("Budget is required"),
      location: Yup.string().required("Location is required"),
      duration: Yup.string().required("Duration is required"),
    }),
    onSubmit,
    enableReinitialize: true, // Needed for edit mode
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">
          {isEdit ? "Edit TV Show / Movie" : "Create TV Show / Movie"}
        </h2>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate(-1)}
        >
          Back
        </Button>
      </div>

      {/* Title */}
      <div>
        <label className="block">Title</label>
        <input
          type="text"
          {...formik.getFieldProps("title")}
          className="border rounded px-3 py-2 w-full"
        />
        {formik.touched.title && formik.errors.title && (
          <p className="text-red-500 text-sm">{formik.errors.title}</p>
        )}
      </div>

      {/* Type */}
      <div>
        <label className="block">Type</label>
        <select
          {...formik.getFieldProps("type")}
          className="border rounded px-3 py-2 w-full"
        >
          <option value="" disabled>
            Select Type
          </option>
          <option value="Movie">Movie</option>
          <option value="TV Show">TV Show</option>
        </select>
        {formik.touched.type && formik.errors.type && (
          <p className="text-red-500 text-sm">{formik.errors.type}</p>
        )}
      </div>

      {/* Director */}
      <div>
        <label className="block">Director</label>
        <input
          type="text"
          {...formik.getFieldProps("director")}
          className="border rounded px-3 py-2 w-full"
        />
        {formik.touched.director && formik.errors.director && (
          <p className="text-red-500 text-sm">{formik.errors.director}</p>
        )}
      </div>

      {/* Budget */}
      <div>
        <label className="block">Budget</label>
        <input
          type="text"
          {...formik.getFieldProps("budget")}
          className="border rounded px-3 py-2 w-full"
        />
        {formik.touched.budget && formik.errors.budget && (
          <p className="text-red-500 text-sm">{formik.errors.budget}</p>
        )}
      </div>

      {/* Location */}
      <div>
        <label className="block">Location</label>
        <input
          type="text"
          {...formik.getFieldProps("location")}
          className="border rounded px-3 py-2 w-full"
        />
        {formik.touched.location && formik.errors.location && (
          <p className="text-red-500 text-sm">{formik.errors.location}</p>
        )}
      </div>

      {/* Duration */}
      <div>
        <label className="block">Duration</label>
        <input
          type="text"
          {...formik.getFieldProps("duration")}
          className="border rounded px-3 py-2 w-full"
        />
        {formik.touched.duration && formik.errors.duration && (
          <p className="text-red-500 text-sm">{formik.errors.duration}</p>
        )}
      </div>

      <div className="text-center py-6">
        <Button variant="contained" color="primary" type="submit">
          {isEdit ? "Update TV Show" : "Create TV Show"}
        </Button>
      </div>
    </form>
  );
};
