import React from "react";

const Contact = () => {
  return (
    <>
      <div className="container-fluid py-3 bg-info">
        <button className="py-4">
          <button className="btn btn-primary ">primary</button>
          <button className="btn btn-secondary">secondary</button>
          <button className="btn btn-success">success</button>
          <button className="btn btn-info">info</button>
          <button className="btn btn-warning">warning</button>
          <button className="btn btn-danger">danger</button>
          <button className="btn btn-dark">dark</button>
          <button className="btn btn-light">light</button>
          <button className="btn btn-danger"> red button</button>
        </button>
        <h2>Flip an Image</h2>
        <p>Move your mouse over the image.</p>
        <div className="container ">
          <div className="row ">
            <div className=" col-md-5">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/stuffed-toy/n/r/k/teddy-bear-6-feet-panda-beautiful-gift-for-some-one-special-72-original-imagn9hvu8nujcjy.jpeg?q=70"
                alt="Paris"
                width="400"
                height="300"
                // className="d-flex"
              />
            </div>
            <div className="col-md-7 border-radius">
              <div className="card" style={{ borderRadius: "5px" }}>
                <div className="card-header">
                  <i icon></i>
                  this is a card for daddy bear
                </div>
                <div className="card-body  bg-success">
                  <div className="card-body d-flex">
                    <img
                      src="https://rukminim2.flixcart.com/image/612/612/xif0q/stuffed-toy/n/r/k/teddy-bear-6-feet-panda-beautiful-gift-for-some-one-special-72-original-imagn9hvu8nujcjy.jpeg?q=70"
                      // src="..\..\public\photo\hems.jpg"
                      alt="abc"
                      width={"100px"}
                    />
                    <h4 className="mx-2">this is a beautiful daddy bear</h4>
                  </div>
                </div>
                <div className="card-footer bg-warning">footer</div>
              </div>
            </div>
          </div>
        </div>

        <div>Contact</div>
        <div className=" d-flex">
          <img
            src="https://rukminim2.flixcart.com/image/612/612/xif0q/stuffed-toy/n/r/k/teddy-bear-6-feet-panda-beautiful-gift-for-some-one-special-72-original-imagn9hvu8nujcjy.jpeg?q=70"
            // src="..\..\public\photo\hems.jpg"
            alt="abc"
            width={"600px"}
          />
          <h3 className="">
            To create an inline flexbox container, use the d-inline-flex class:
          </h3>
          {/* <div className="row"> */}
          <div className="col-md-4">
            <div className="card">
              <div className="card-header">header</div>
              <div className="card-body d-flex">
                <img
                  src="https://rukminim2.flixcart.com/image/612/612/xif0q/stuffed-toy/n/r/k/teddy-bear-6-feet-panda-beautiful-gift-for-some-one-special-72-original-imagn9hvu8nujcjy.jpeg?q=70"
                  // src="..\..\public\photo\hems.jpg"
                  alt="abc"
                  width={"100px"}
                />
                <h4 className="mx-2 bg-danger">
                  this is a beautiful daddy bear
                </h4>
              </div>
              <div className="card-footer">
                <button className="btn btn-primary " style={{ width: "100%" }}>
                  more...
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* </div> */}
      </div>
    </>
  );
};

export default Contact;
