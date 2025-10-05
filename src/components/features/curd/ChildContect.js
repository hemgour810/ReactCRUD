import React, { useState } from "react";

const ChildContect = () => {
  const [name, setName] = useState();
  const [age, setAge] = useState();
  const [number, setNumber] = useState();
  const [address, setAddress] = useState();
  const [intrest, setIntrest] = useState();
  const [tnc, setTnc] = useState();

  const getFormData = (e) => {
    console.log(name, age, number, address, intrest, " data");
    e.preventDefault();
  };
  // setName;
  const clear = () => {
    setName();
    // age(" ");
    // number("");
    // address("");
  };
  return (
    <>
      <div className="bg-danger">
        <h2>this is a conponent</h2>
        <div className="container  bg-warning">
          <div className="container-fluid bg-secondary">
            <div className="row">
              <div className="col-md-4 offset-5 bg-success py-5">
                <form action="" onSubmit={getFormData}>
                  <label htmlFor="name">
                    name:{" "}
                    <input
                      type="text"
                      placeholder="name"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <br />
                  <label htmlFor="age">
                    age:{" "}
                    <input
                      type="text"
                      placeholder="age"
                      className="form-control"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </label>
                  <br />
                  <br />
                  <label htmlFor="number">
                    number:{" "}
                    <input
                      type="number"
                      placeholder="number"
                      className="form-control"
                      value={number}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <br />
                  <br />
                  <label htmlFor="address">
                    address:{" "}
                    <input
                      type="text"
                      placeholder="address"
                      className="form-control bg-danger"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </label>
                  <br />
                  <br />
                  <label htmlFor="">select options:-</label>
                  <select onChange={(e) => setIntrest(e.target.value)}>
                    <option>select options</option>
                    <option>marvel</option>
                    <option>DC</option>
                    <option>AC</option>
                  </select>
                  <br />
                  <br />
                  <input
                    type="checkbox"
                    value={intrest}
                    onChange={(e) => setTnc(e.target.checked)}
                  />{" "}
                  <span>Accept Terms and conditions</span>
                  <br />
                  <br />
                  <button className="btn btn-warning   my-5">
                    click to submit
                  </button>
                  <button onClick={clear}>clear</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChildContect;
