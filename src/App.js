// Filename - App.js
import React from "react";
import "./App.css";
import AllRoutes from "./route/AllRoutes";
import Header from "./components/shared/Header";
// -------------------new ------------------
import Add from "./components/features/curd/Add";
import Create from "./components/features/curd/Create";
import { Route, Routes } from "react-router-dom";
import CrudRoutes from "./components/features/curd/CrudRoutes";
import Todo from "./components/features/curd/Todo";

// let age = 21;

// if (age >= 18) {
//   // console.log("yes u r eligible");
// }

function App() {
  return (
    <>
      <Header />
      {/* <h3>hey this is a app page</h3> */}
      {/* <Routes>
			<Route path='/create' element=  {<Create/>} />
			<Route path='/add' element=  {<Add />} />
      </Routes> */}
      <AllRoutes />
      {/* <Todo /> */}
      {/* <CrudRoutes /> */}
    </>
  );
}

export default App;
