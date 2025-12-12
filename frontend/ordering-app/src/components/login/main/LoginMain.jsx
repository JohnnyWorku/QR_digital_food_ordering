import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginMain = () => {
  const [adminId, setAdminId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get("http://localhost:5000/api/v1/admins", {
        params: { admin_id: adminId },
      });

      const admin = response.data.data.admin[0]; // assuming the admin data is returned in an array
      if (admin) {
        if (
          admin.admin_name === username &&
          admin.admin_password === password
        ) {
          navigate("/admins"); // redirect to admins page
        } else {
          alert("Invalid username or password.");
        }
      } else {
        alert("Admin not found.");
      }
    } catch (error) {
      console.error("Error fetching admin data:", error);
      alert("An error occurred while logging in.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <form onSubmit={handleSubmit} style={{ width: "400px" }}>
        <div className="mb-3">
          <label htmlFor="adminId" className="form-label">
            Admin ID
          </label>
          <input
            type="text"
            className="form-control"
            id="adminId"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            className="form-control"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-describedby="usernameHelp"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default LoginMain;
