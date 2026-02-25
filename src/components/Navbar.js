import { Link, useNavigate } from "react-router-dom";
import { useCourseContext } from "../context/CourseContext";

function Navbar() {
  const { userRole, setUserRole } = useCourseContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserRole(null);
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h1>Course Scheduler</h1>

      <div className="nav-buttons">
        <Link to="/" className="btn btn-primary">Home</Link>

        {userRole === "student" && (
          <>
            <Link to="/courses" className="btn btn-primary">
              Courses
            </Link>

            <Link to="/schedule" className="btn btn-primary">
              View Time Table
            </Link>
          </>
        )}

        {userRole === "admin" && (
          <>
            <Link to="/admin" className="btn btn-primary">
              Admin Dashboard
            </Link>

            <Link to="/admin/add-course" className="btn btn-primary">
              Add Course
            </Link>
          </>
        )}

        {!userRole && (
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        )}

        {userRole && (
          <button
            onClick={handleLogout}
            className="btn btn-danger"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;