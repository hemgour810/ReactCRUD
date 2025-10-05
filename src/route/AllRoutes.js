import React from "react";

import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import Create from "../components/Create";
import Edit from "../components/Edit";
import About from "../components/features/About";
import Contact from "../components/features/Contact";
import CrudRoutes from "../components/features/curd/CrudRoutes";
import Todo from "../components/features/curd/Todo";
import ChildContect from "../components/features/curd/ChildContect";
import Dropdown from "../components/features/curd/Dropdown";
// import "./App.css";

const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/child" element={<ChildContect />} />
        <Route path="/curdRoutes" element={<CrudRoutes />} />
        <Route path="/todolist" element={<Todo />} />
        <Route path="/dropdown" element={<Dropdown />} />
      </Routes>
    </>
  );
};

export default AllRoutes;
