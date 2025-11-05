import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Login() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100" >
      <div
        className="card p-4 "
        style={{
          width: "500px",
          borderRadius: "10px",
          backgroundColor: "#fff4b",
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "black" }}>
          Login
        </h3>
        <form>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              
            />
          </div>
          <button className="btn w-100 text-white">
            Login
          </button>
        </form>

        
      </div>
    </div>
  );
}

export default Login;
