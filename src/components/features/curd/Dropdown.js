import axios from "axios";
import React, { useEffect, useState } from "react";

const Dropdown = () => {
  const [user, setUser] = useState([]);
  useEffect(() => {
    // Fetching the data when the component mounts
    axios
      .get("https://dummyjson.com/users")
      .then((response) => {
        setUser(response.data.users); // Assuming the API returns users inside a 'users' key
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <>
      <div className="container my-4">
        <div className="row">
          <div className="col-md-12">
            <h4>List of All User</h4>
            <table className="table table-dark">
              <thead>
                <tr>
                  <th>S.no</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>BirthDate</th>
                </tr>
              </thead>
              <tbody>
                {user.map((value, index) => {
                  return (
                    <tr key={value.id}>
                      <td>{index + 1}</td>
                      <td>{value.firstName}</td>
                      <td>{value.email}</td>
                      <td>{value.birthDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dropdown;
