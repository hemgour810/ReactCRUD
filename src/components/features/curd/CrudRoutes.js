import React from "react";
import Create from "./Create";
import { Route, Routes } from "react-router-dom";
import Add from "./Add";
import EditUpdata from "./EditUpdata";

const CrudRoutes = () => {
  return (
    <>
      <div>CrudRoutes</div>
      <Routes>
        <Route path="create" element={<Create />} />
        <Route path="/add" element={<Add />} />
        <Route path="/EditUpdata" element={<EditUpdata />} />
      </Routes>
      <Create />
    </>
  );
};

export default CrudRoutes;
