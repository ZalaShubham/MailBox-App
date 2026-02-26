import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Signup = () => {
  const [form, setForm] = useState({
    Full_Name: "",
    Last_Name: "",
    Email: "",
    Password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5001/api/email/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Signup successful. Please login.");
      window.location.href = "/signin";
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow p-4" style={{ width: "420px" }}>
        <h3 className="text-center mb-3 fw-bold">Create Account</h3>

        <form onSubmit={handleSignup}>
          <input
            className="form-control mb-3"
            placeholder="First Name"
            name="Full_Name"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Last Name"
            name="Last_Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            name="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            name="Password"
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary w-100">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account?{" "}
          <a href="/signin">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
