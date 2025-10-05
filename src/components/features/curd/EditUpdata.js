import React, { useEffect, useState } from "react";
import { Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Employees from "./Employees";
import { v4 as uuid } from "uuid";
import { Link, useNavigate } from "react-router-dom";
const EditUpdata = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [id, setId] = useState("");

  let history = useNavigate();

  let index = Employees.map(function (e) {
    return e.id;
  }).indexOf(id);

  // let history= useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    let a = Employees[index];
    a.Name = name;
    a.age = age;

    history("/crudRoutes");

    if (!name || !age) {
      alert("Name and Age are required");
      return;
    }
  };

  useEffect(() => {
    setName(localStorage.getItem("Name") || "");
    setAge(localStorage.getItem("Age") || "");
    setId(localStorage.getItem("Id") || "");
  }, []);

  return (
    <div>
      <Form className="d-grid gap-2" style={{ margin: "15rem" }}>
        <Form.Group className="mb-3" controlId="formName">
          <Form.Control
            type="text"
            value={name}
            placeholder="Eter your name"
            onChange={(e) => setName(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>
        <Form.Group className="mb-3" controlId="formAge">
          <Form.Control
            type="number"
            value={age}
            placeholder="Eter your age"
            onChange={(e) => setAge(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        <Button onClick={(e) => handleSubmit(e)} type="submit">
          Updata
        </Button>
      </Form>
    </div>
  );
};

export default EditUpdata;
