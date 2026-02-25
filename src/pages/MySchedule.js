import { useCourseContext } from "../context/CourseContext";

function MySchedule() {
  const { registeredCourses, dropCourse, totalCredits } = useCourseContext();

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <div className="schedule-container">

      <h1 className="page-title">My Schedule</h1>

      <div className="schedule-stats">
        <div className="stat-box">
          <h3>{registeredCourses.length}</h3>
          <p>Total Courses</p>
        </div>

        <div className="stat-box">
          <h3>{totalCredits}</h3>
          <p>Total Credits</p>
        </div>
      </div>

      {/* ===== MODERN TABLE ===== */}
      <div className="schedule-table-wrapper">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Course ID</th>
              <th>Course</th>
              <th>Instructor</th>
              <th>Time</th>
              <th>Credits</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {registeredCourses.map((course) => (
              <tr key={course.id}>
                <td>{course.day}</td>
                <td>{course.id}</td>
                <td>{course.name}</td>
                <td>{course.instructor}</td>
                <td>
                  {course.startTime} - {course.endTime}
                </td>
                <td>{course.credits}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => dropCourse(course.id)}
                  >
                    Drop
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===== WEEKLY GRID VIEW ===== */}
      <h2 className="weekly-title">Weekly Schedule View</h2>

      <div className="weekly-grid">
        {days.map((day) => {
          const dayCourses = registeredCourses.filter(
            (course) => course.day === day
          );

          return (
            <div key={day} className="day-card">
              <h3>{day}</h3>

              {dayCourses.length === 0 ? (
                <p className="no-class">No classes</p>
              ) : (
                dayCourses.map((course) => (
                  <div key={course.id} className="class-card">
                    <strong>{course.id}</strong>
                    <p>{course.name}</p>
                    <span>
                      {course.startTime} - {course.endTime}
                    </span>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default MySchedule;