import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import { EditTVShow } from "./pages/EditTVShow";
import CreateTVShow from "./pages/CreateShow";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tvshows/create" element={<CreateTVShow />} />
        <Route path="/tvshows/edit/:id" element={<EditTVShow />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
