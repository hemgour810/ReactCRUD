import React from "react";
import { NavLink } from "react-bootstrap";
// import Home from "../components/Home";
import Home from "../Home";
import { Link } from "react-router-dom";

// import CrudRoutes from "./curd/CrudRoutes";

const About = () => {
  // for (let i = 0; i <= 19; i++) {
  //   console.log(i);
  // }

  return (
    <>
      <div className=" d-flex">
        <h3 className=" px-4">
          To create an inline flexbox container, use the d-inline-flex class:
        </h3>
        {/* <h3>owjflkjdfkldlkflkdsfklfklsf lfdklsfkldsflk lkf</h3> */}
        <img
          src="https://5.imimg.com/data5/SELLER/Default/2023/1/RC/GB/VA/2457451/times-notebook-a5-with-elastic-closure-wpp1373--500x500.jpg"
          width={"400px"}
          className=" offset-2"
        />
      </div>
      <div className="bg-success">
        <h2 className=" offset-4">taddy bear</h2>
      </div>
      <div className="row bg-secondary">
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <Link to="https://www.flipkart.com/toys/soft-toys/teddy-bears/pr?sid=tng,clb,xv3">
                <img
                  src="https://rukminim2.flixcart.com/image/416/416/xif0q/stuffed-toy/t/4/a/5-feet-stuffed-spongy-hugable-imported-teddy-bear-super-quality-original-imah3hg4tmbvtawb.jpeg?q=70&crop=false"
                  alt="img "
                  style={{
                    // height: "300px",
                    width: "200px",
                  }}
                />
              </Link>
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
              {/* <NavLink to="home">
                <Home />
              </NavLink> */}
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <Link to="https://www.flipkart.com/toys/soft-toys/teddy-bears/pr?sid=tng,clb,xv3">
                <img
                  src="https://rukminim2.flixcart.com/image/612/612/kwl0akw0/stuffed-toy/k/h/i/5-feet-stuffed-spongy-huggable-smar-toys-cute-soft-red-teddy-original-imag982wnngwad3n.jpeg?q=70"
                  alt="img "
                  style={{
                    // height: "300px",
                    width: "200px",
                  }}
                />
              </Link>
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <Link to="https://www.flipkart.com/toys/soft-toys/teddy-bears/pr?sid=tng,clb,xv3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm8lMTIzKN5kM-jjrYAOGqmWG91pS2mVTtZFPSVR20I3_-tcsR2vUZDmQYAU1z_sHoOJQ&usqp=CAU"
                  alt="img "
                  style={{
                    // height: "300px",
                    width: "200px",
                  }}
                />
              </Link>
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <Link to="https://www.flipkart.com/toys/soft-toys/teddy-bears/pr?sid=tng,clb,xv3 ">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgDrM95SKgbxRXJnfmFok1rH5eFc-BCVBkHOd2n1PcwkpVOSEQNU0VgoxPjx6pqhcK57w&usqp=CAU"
                  alt="img "
                  style={{
                    // height: "300px",
                    width: "200px",
                  }}
                />
              </Link>
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <Link to="https://www.flipkart.com/toys/soft-toys/teddy-bears/pr?sid=tng,clb,xv3 ">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKJKkoz1nJ6beKKsT3UmHpEKXn754Lu2qYFuACjSJRUM782TGAtwhqCVzBP3Vb714qrs&usqp=CAU"
                  alt="img "
                  style={{
                    // height: "300px",
                    width: "200px",
                    height: "200px",
                  }}
                />
              </Link>
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <Link to="https://www.flipkart.com/toys/soft-toys/teddy-bears/pr?sid=tng,clb,xv3 ">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPYmt883eyT-Q4ywK81oZ9VU7AVUCGHGzGYQ&s"
                  alt="img "
                  style={{
                    // height: "300px",
                    width: "200px",
                  }}
                />
              </Link>
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://img.pikbest.com/origin/09/21/36/998pIkbEsTz5R.png!sw800"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://i.pinimg.com/originals/23/bf/a7/23bfa774eb503426d3278247aa6aaae3.jpg"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm8lMTIzKN5kM-jjrYAOGqmWG91pS2mVTtZFPSVR20I3_-tcsR2vUZDmQYAU1z_sHoOJQ&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgDrM95SKgbxRXJnfmFok1rH5eFc-BCVBkHOd2n1PcwkpVOSEQNU0VgoxPjx6pqhcK57w&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKJKkoz1nJ6beKKsT3UmHpEKXn754Lu2qYFuACjSJRUM782TGAtwhqCVzBP3Vb714qrs&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                  height: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPYmt883eyT-Q4ywK81oZ9VU7AVUCGHGzGYQ&s"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row bg-secondary">
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://img.pikbest.com/origin/09/21/36/998pIkbEsTz5R.png!sw800"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://i.pinimg.com/originals/23/bf/a7/23bfa774eb503426d3278247aa6aaae3.jpg"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm8lMTIzKN5kM-jjrYAOGqmWG91pS2mVTtZFPSVR20I3_-tcsR2vUZDmQYAU1z_sHoOJQ&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgDrM95SKgbxRXJnfmFok1rH5eFc-BCVBkHOd2n1PcwkpVOSEQNU0VgoxPjx6pqhcK57w&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKJKkoz1nJ6beKKsT3UmHpEKXn754Lu2qYFuACjSJRUM782TGAtwhqCVzBP3Vb714qrs&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                  height: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPYmt883eyT-Q4ywK81oZ9VU7AVUCGHGzGYQ&s"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://img.pikbest.com/origin/09/21/36/998pIkbEsTz5R.png!sw800"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://i.pinimg.com/originals/23/bf/a7/23bfa774eb503426d3278247aa6aaae3.jpg"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm8lMTIzKN5kM-jjrYAOGqmWG91pS2mVTtZFPSVR20I3_-tcsR2vUZDmQYAU1z_sHoOJQ&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgDrM95SKgbxRXJnfmFok1rH5eFc-BCVBkHOd2n1PcwkpVOSEQNU0VgoxPjx6pqhcK57w&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKJKkoz1nJ6beKKsT3UmHpEKXn754Lu2qYFuACjSJRUM782TGAtwhqCVzBP3Vb714qrs&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                  height: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPYmt883eyT-Q4ywK81oZ9VU7AVUCGHGzGYQ&s"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row bg-secondary">
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://img.pikbest.com/origin/09/21/36/998pIkbEsTz5R.png!sw800"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://i.pinimg.com/originals/23/bf/a7/23bfa774eb503426d3278247aa6aaae3.jpg"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm8lMTIzKN5kM-jjrYAOGqmWG91pS2mVTtZFPSVR20I3_-tcsR2vUZDmQYAU1z_sHoOJQ&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgDrM95SKgbxRXJnfmFok1rH5eFc-BCVBkHOd2n1PcwkpVOSEQNU0VgoxPjx6pqhcK57w&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKJKkoz1nJ6beKKsT3UmHpEKXn754Lu2qYFuACjSJRUM782TGAtwhqCVzBP3Vb714qrs&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                  height: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-success">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPYmt883eyT-Q4ywK81oZ9VU7AVUCGHGzGYQ&s"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://img.pikbest.com/origin/09/21/36/998pIkbEsTz5R.png!sw800"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://i.pinimg.com/originals/23/bf/a7/23bfa774eb503426d3278247aa6aaae3.jpg"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm8lMTIzKN5kM-jjrYAOGqmWG91pS2mVTtZFPSVR20I3_-tcsR2vUZDmQYAU1z_sHoOJQ&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgDrM95SKgbxRXJnfmFok1rH5eFc-BCVBkHOd2n1PcwkpVOSEQNU0VgoxPjx6pqhcK57w&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKJKkoz1nJ6beKKsT3UmHpEKXn754Lu2qYFuACjSJRUM782TGAtwhqCVzBP3Vb714qrs&usqp=CAU"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                  height: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-2 text-white p-1 py-2">
          <div className="card bg-danger">
            <div className="card-body">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPYmt883eyT-Q4ywK81oZ9VU7AVUCGHGzGYQ&s"
                alt="img "
                style={{
                  // height: "300px",
                  width: "200px",
                }}
              />
              <h2>hello card</h2>
            </div>
            <div className="card-footer">
              <button>
                <Link to="/">card details...</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* <CrudRoutes /> */}
    </>
  );
};

export default About;
