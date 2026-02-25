import { useCourseContext } from "../context/CourseContext";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const {
    courses,
    deleteCourse,
  } = useCourseContext();

  const navigate = useNavigate();

  const totalEnrollments = courses.reduce(
    (sum, course) => sum + course.registeredStudents,
    0
  );

  return (
    <div className="admin-container">

      <h1 className="page-title">Admin Dashboard</h1>

      {/* ===== STATS SECTION ===== */}
      <div className="admin-stats">
        <div className="stat-box">
          <h3>{courses.length}</h3>
          <p>Total Courses</p>
        </div>

        <div className="stat-box">
          <h3>{totalEnrollments}</h3>
          <p>Total Enrollments</p>
        </div>
      </div>

      {/* ===== ADD BUTTON ===== */}
      <div className="admin-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/admin/add-course")}
        >
          + Add New Course
        </button>
      </div>

      {/* ===== MODERN TABLE ===== */}
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Course</th>
              <th>Instructor</th>
              <th>Credits</th>
              <th>Day</th>
              <th>Time</th>
              <th>Enrolled</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.name}</td>
                <td>{course.instructor}</td>
                <td>{course.credits}</td>
                <td>{course.day}</td>
                <td>
                  {course.startTime} - {course.endTime}
                </td>
                <td>
                  <span className="enroll-badge">
                    {course.registeredStudents} / {course.maxStudents}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-edit"
                    onClick={() =>
                      navigate("/admin/edit-course", { state: course })
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteCourse(course.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default AdminDashboard;