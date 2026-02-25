import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCourseContext } from "../context/CourseContext";

function Login() {
  const navigate = useNavigate();
  const { setUserRole } = useCourseContext();

  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // ✅ Set role in context
    setUserRole(role);

    // ✅ Redirect based on role
    if (role === "student") {
      navigate("/courses");
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h2>Login to Course Scheduler</h2>
        <p className="login-subtitle">
          Demo Login – Use any email and password
        </p>

        <form onSubmit={handleLogin}>

          {/* ROLE TOGGLE */}
          <label>Select Role</label>
          <div className="role-toggle">
            <button
              type="button"
              className={role === "student" ? "role-btn active" : "role-btn"}
              onClick={() => setRole("student")}
            >
              Student
            </button>

            <button
              type="button"
              className={role === "admin" ? "role-btn active" : "role-btn"}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
          </div>

          {/* EMAIL */}
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn btn-primary login-btn">
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;