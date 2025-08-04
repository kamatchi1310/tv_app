// src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Nodata from "../assets/no_data.png";
import axiosInstance from "../api/axiosInstance";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
} from "@mui/material";

interface TvShow {
  id: number;
  title: string;
  type: string;
  director: string;
  budget: string;
  location: string;
  duration: string;
  createdAt: string;
}

const Dashboard = () => {
  const [tvShows, setTvShows] = useState<TvShow[]>([]);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchTvShows();
  }, []);

  const handleOpenDeleteDialog = (id: number) => {
    setSelectedId(id);
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setSelectedId(null);
  };

  const handleConfirmDelete = async () => {
    if (selectedId) {
      try {
        await axiosInstance.delete(`/tvshows/${selectedId}`);
        fetchTvShows();
      } catch (error) {
        console.error("Error deleting:", error);
      }
      handleCloseDeleteDialog();
    }
  };
  const fetchTvShows = async () => {
    try {
      const res = await axiosInstance.get("/tvshows");
      setTvShows(res.data.data);
    } catch (err) {
      console.error("Error fetching shows:", err);
    }
  };

  const handleAddNew = () => {
    navigate("/tvshows/create");
  };
  const handleEdit = (id: number) => {
    navigate(`/tvshows/edit/${id}`);
  };
  return (
    <Layout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Dashboard</h2>
          <Button variant="contained" color="primary" onClick={handleAddNew}>
            + Add New
          </Button>
        </div>
        {tvShows.length > 0 ? (
          <div className="overflow-x-auto shadow rounded-lg">
            <table className="min-w-full text-left bg-white border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 border">S.No</th>
                  <th className="px-4 py-2 border">Title</th>
                  <th className="px-4 py-2 border">Type</th>
                  <th className="px-4 py-2 border">Director</th>
                  <th className="px-4 py-2 border">Budget</th>
                  <th className="px-4 py-2 border">Location</th>
                  <th className="px-4 py-2 border">Duration</th>
                  <th className="px-4 py-2 border">Created On</th>
                  <th className="px-4 py-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {tvShows.map((show, index) => (
                  <tr key={show.id}>
                    <td className="px-4 py-2 border">{index + 1}</td>
                    <td className="px-4 py-2 border">{show.title}</td>
                    <td className="px-4 py-2 border">{show.type}</td>
                    <td className="px-4 py-2 border">{show.director}</td>
                    <td className="px-4 py-2 border">{show.budget}</td>
                    <td className="px-4 py-2 border">{show.location}</td>
                    <td className="px-4 py-2 border">{show.duration}</td>
                    <td className="px-4 py-2 border">
                      {new Date(show.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2 border space-x-2">
                      <button
                        onClick={() => {
                          handleEdit(show.id);
                        }}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600 hover:underline"
                        onClick={() => handleOpenDeleteDialog(show.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex items-center justify-center h-[60vh] border">
            <img src={Nodata} alt="No Data" className="max-h-[500px]" />
          </div>
        )}
      </div>
      <Dialog open={openDeleteDialog} onClose={handleCloseDeleteDialog}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this TV Show / Movie?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteDialog}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default Dashboard;
