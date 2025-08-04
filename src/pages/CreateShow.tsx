import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import Layout from "../components/Layout";
import { TVShowForm } from "../components/TvShowForm";
import { TVShowFormValues } from "../types/tvshow";
import { useState } from "react";
import ErrorDialog from "../components/ErrorDialog";

const CreateTVShow = () => {
  const navigate = useNavigate();
  const [openError, setOpenError] = useState<string>("");
  const handleCreate = async (formData: TVShowFormValues) => {
    await axiosInstance
      .post("/tvshows", formData)
      .then(() => {
        setOpenError("TV Show created successfully!");
        navigate("/dashboard");
      })
      .catch((error) => {
        setOpenError(
          error.response.status === 409
            ? "A TV Show with this title already exists."
            : "Failed to create TV Show. Please try again."
        );
      });
  };

  return (
    <Layout>
      <div className="px-6">
        <TVShowForm
          initialValues={{
            title: "",
            type: "",
            director: "",
            budget: "",
            location: "",
            duration: "",
          }}
          onSubmit={handleCreate}
        />
      </div>
      <ErrorDialog
        open={Boolean(openError)}
        onClose={() => setOpenError("")}
        message={openError}
      />
    </Layout>
  );
};

export default CreateTVShow;
