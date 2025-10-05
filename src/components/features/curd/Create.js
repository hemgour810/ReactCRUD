import React from "react";
import { Button, Table } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Employees from "./Employees";
import { Link, useNavigate } from "react-router-dom";
import Add from "./Add";

const Create = () => {
  // let history = useNavigate();

  const handleEdit = (id, name, age) => {
    localStorage.setItem("Name", name);
    localStorage.setItem("Age", age);
    localStorage.setItem("Id", id);
  };

  const navigate = useNavigate();

  const handleDelete = (id) => {
    let index = Employees.map(function (e) {
      return e.id;
    }).indexOf(id);

    Employees.splice(index, 1);

    // history('/crudRoutes')
  };
  //    const redirect = () => {
  //     navigate('/add')
  //    }
  return (
    <>
      <div style={{ margin: "10rem" }}>
        <Table striped bordered hover size="sm">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {Employees && Employees.length > 0 ? (
              Employees.map((item) => {
                return (
                  <tr>
                    <td> {item.Name} </td>
                    <td> {item.Age} </td>
                    <td>
                      <Link to="/editUpdata">
                        <Button
                          onClick={() =>
                            handleEdit(item.id, item.Name, item.Age)
                          }
                        >
                          Edit
                        </Button>
                      </Link>
                    </td>
                    <td>
                      <Button onClick={() => handleDelete(item.id)}>
                        {" "}
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <div className=" " style={{ minHeight: "50px", width: "100vh" }}>
                <h2 style={{ backgroundColor: "" }}>No data available</h2>
              </div>
            )}
          </tbody>
        </Table>
        <br />
        <Link className="d-grid gap-2" to="/add">
          <Button size="lg">Add Employee</Button>
        </Link>
      </div>
    </>
  );
};

export default Create;
