import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { TVShowForm } from "../components/TvShowForm";
import { TVShowFormValues } from "../types/tvshow";
import axiosInstance from "../api/axiosInstance";
import Layout from "../components/Layout";
import ErrorDialog from "../components/ErrorDialog";

export const EditTVShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState<TVShowFormValues | null>(
    null
  );
  const [openError, setOpenError] = useState<string>("");

  useEffect(() => {
    axiosInstance.get(`/tvshows/${id}`).then((res) => {
      setInitialValues(res.data.data);
    });
  }, [id]);

  const handleUpdate = async (formData: TVShowFormValues) => {
    await axiosInstance
      .put(`/tvshows/${id}`, formData)
      .then(() => {
        setOpenError("TV Show updated successfully!");
        navigate("/dashboard");
      })
      .catch((error) => {
        setOpenError(
          error.response.status === 409
            ? "A TV Show with this title already exists."
            : "Failed to update TV Show. Please try again."
        );
      });
    // redirect or toast
  };

  if (!initialValues) return <p>Loading...</p>;

  return (
    <Layout>
      <div className="px-6">
        <TVShowForm
          initialValues={initialValues}
          onSubmit={handleUpdate}
          isEdit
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
