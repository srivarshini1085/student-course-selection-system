import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "40px" }}>

      {/* ===== HERO SECTION ===== */}
      <div
        className="card"
        style={{
          height: "260px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center"
        }}
      >
        <h1 style={{ marginBottom: "15px" }}>
          Welcome to Course Scheduler
        </h1>

        <p style={{ marginBottom: "20px", opacity: "0.8" }}>
          Your Complete Student Course Selection and Scheduling Platform
        </p>

        <div style={{ display: "flex", gap: "15px" }}>
          <Link to="/courses" className="btn btn-primary">
            Browse Courses
          </Link>

          <Link
            to="/login"
            className="btn"
            style={{
              background: "transparent",
              border: "1px solid #6366f1",
              color: "#fff"
            }}
          >
            Get Started
          </Link>
        </div>
      </div>


      {/* ===== FEATURES SECTION ===== */}
      <div
        className="grid grid-3"
        style={{ marginTop: "60px" }}
      >
        <div className="card">
          <h3>Course Selection</h3>
          <p>Browse and select courses tailored to your academic goals.</p>
        </div>

        <div className="card">
          <h3>Schedule Building</h3>
          <p>Build your perfect schedule with our intuitive system.</p>
        </div>

        <div className="card">
          <h3>Conflict Detection</h3>
          <p>Automatic time conflict detection to prevent clashes.</p>
        </div>
      </div>


      {/* ===== HOW IT WORKS SECTION ===== */}
      <div style={{ marginTop: "80px" }}>
        <h2 style={{ marginBottom: "30px" }}>How It Works</h2>

        <div className="grid grid-3">
          <div className="card">
            <h2 style={{ color: "#6366f1" }}>1</h2>
            <h3>Login</h3>
            <p>Sign in as a student or admin.</p>
          </div>

          <div className="card">
            <h2 style={{ color: "#ec4899" }}>2</h2>
            <h3>Select Courses</h3>
            <p>Choose courses based on availability and credits.</p>
          </div>

          <div className="card">
            <h2 style={{ color: "#22c55e" }}>3</h2>
            <h3>Generate Schedule</h3>
            <p>Automatically create your timetable without conflicts.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;