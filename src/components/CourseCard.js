import React from 'react';

const CourseCard = ({ course, action, isRegistered }) => {
  return (
    <div className="course-card">
      <div className="course-header">
        <h3>{course.name}</h3>
        <span className="course-id">{course.id}</span>
      </div>
      
      <div className="course-details">
        {/* ENHANCED VISIBILITY FOR DAY AND TIME */}
        <div className="detail-row">
          <span className="icon">📅</span>
          <span className="label">Day:</span>
          <span className="value">{course.day}</span>
        </div>
        <div className="detail-row">
          <span className="icon">⏰</span>
          <span className="label">Time:</span>
          <span className="value">{course.startTime} - {course.endTime}</span>
        </div>
        <p><strong>Instructor:</strong> {course.instructor}</p>
        <p><strong>Credits:</strong> {course.credits}</p>
        <p className={course.registeredStudents >= course.maxStudents ? 'seats-full' : 'seats-available'}>
          Seats: {course.registeredStudents} / {course.maxStudents}
        </p>
      </div>
      
      <button 
        className={`action-btn ${isRegistered ? 'btn-drop' : ''} ${!isRegistered && course.registeredStudents >= course.maxStudents ? 'disabled' : ''}`}
        onClick={() => action(course.id)}
        disabled={!isRegistered && course.registeredStudents >= course.maxStudents}
      >
        {isRegistered ? 'Drop Course' : 'Register Now'}
      </button>
    </div>
  );
};

export default CourseCard;