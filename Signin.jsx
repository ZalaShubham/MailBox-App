import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Signin = () => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const handleSignin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5001/api/email/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Email, Password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "/mail";
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-3 fw-bold">Login</h3>

        <form onSubmit={handleSignin}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn btn-success w-100">
            Sign In
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          New user? <a href="/signup">Create account</a>
        </p>
      </div>
    </div>
  );
};

export default Signin;
