import { useCourseContext } from "../context/CourseContext";

function StudentDashboard() {
  const {
  courses,
  registeredCourses,
  totalCredits,
  searchTerm,
  setSearchTerm,
  filterDay,
  setFilterDay,
  registerCourse,
} = useCourseContext();

  // Format time to AM/PM
  const formatTime = (time) => {
    const [hour, minute] = time.split(":");
    let h = parseInt(hour);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  };

  return (
    <div className="courses-container">

      {/* ===== PAGE TITLE ===== */}
      <h1 className="page-title">Available Courses</h1>

      {/* ===== STATS SECTION ===== */}
      <div className="stats-row">
        <div className="stat-box">
          <h3>{registeredCourses.length}</h3>
          <p>Registered Courses</p>
        </div>

        <div className="stat-box">
          <h3>{totalCredits}</h3>
          <p>Total Credits</p>
        </div>
      </div>

      {/* ===== SEARCH + FILTER ===== */}
      <div className="filter-section">

        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="day-filters">
          {["All", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
            <button
              key={day}
              type="button"
              className={filterDay === day ? "day-btn active" : "day-btn"}
              onClick={() => setFilterDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

      </div>

      {/* ===== COURSES GRID ===== */}
      <div className="course-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">

            {/* TOP SECTION */}
            <div className="course-top">
              <h3>{course.name}</h3>
              <span className="credit-badge">
                {course.credits} Credits
              </span>
            </div>

            {/* BODY */}
            <div className="course-body">
              <p><strong>Instructor:</strong> {course.instructor}</p>
              <p><strong>Day:</strong> {course.day}</p>
              <p>
                <strong>Time:</strong>{" "}
                {formatTime(course.startTime)} - {formatTime(course.endTime)}
              </p>
              <p>
                <strong>Seats:</strong>{" "}
                {course.registeredStudents}/{course.maxStudents}
              </p>
            </div>

            {/* FOOTER */}
            <div className="course-footer">
              <button
                className="btn btn-primary"
                onClick={() => registerCourse(course.id)}
                disabled={course.registeredStudents >= course.maxStudents}
              >
                {course.registeredStudents >= course.maxStudents
                  ? "Full"
                  : "Enroll"}
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default StudentDashboard;