import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCourseContext } from '../context/CourseContext';

const AddCourse = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addCourse, updateCourse, courses } = useCourseContext();
  
  const editCourse = location.state?.course;
  const isEditMode = !!editCourse;

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    instructor: '',
    credits: '',
    day: 'Monday',
    startTime: '',
    endTime: '',
    maxStudents: ''
  });

  useEffect(() => {
    if (editCourse) {
      setFormData(editCourse);
    }
  }, [editCourse]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const checkTimeConflict = () => {
    const conflictingCourse = courses.find(course => {
      if (isEditMode && course.id === formData.id) return false;
      if (course.day !== formData.day) return false;

      const newStart = timeToMinutes(formData.startTime);
      const newEnd = timeToMinutes(formData.endTime);
      const existingStart = timeToMinutes(course.startTime);
      const existingEnd = timeToMinutes(course.endTime);

      return (newStart < existingEnd && newEnd > existingStart);
    });

    return conflictingCourse;
  };

  const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.id || !formData.name || !formData.instructor || 
        !formData.credits || !formData.startTime || !formData.endTime || !formData.maxStudents) {
      alert('Please fill in all fields');
      return;
    }

    if (timeToMinutes(formData.startTime) >= timeToMinutes(formData.endTime)) {
      alert('End time must be after start time');
      return;
    }

    const conflictingCourse = checkTimeConflict();
    if (conflictingCourse) {
      alert(`Time conflict detected with ${conflictingCourse.name} (${conflictingCourse.id})`);
      return;
    }

    const courseData = {
      ...formData,
      credits: parseInt(formData.credits),
      maxStudents: parseInt(formData.maxStudents)
    };

    let success;
    if (isEditMode) {
      success = updateCourse(formData.id, courseData);
    } else {
      success = addCourse(courseData);
    }

    if (success) {
      navigate('/admin');
    }
  };

  return (
    <div className="add-course-page">
      <div className="form-container">
        <h1>{isEditMode ? 'Edit Course' : 'Add New Course'}</h1>
        <form onSubmit={handleSubmit} className="course-form">
          <div className="form-row">
            <div className="form-group">
              <label>Course ID *</label>
              <input 
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                disabled={isEditMode}
                className="form-control"
                placeholder="e.g., CS101"
              />
            </div>
            <div className="form-group">
              <label>Course Name *</label>
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g., Introduction to Programming"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Instructor *</label>
              <input 
                type="text"
                name="instructor"
                value={formData.instructor}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g., Dr. Smith"
              />
            </div>
            <div className="form-group">
              <label>Credits *</label>
              <input 
                type="number"
                name="credits"
                value={formData.credits}
                onChange={handleChange}
                className="form-control"
                min="1"
                max="6"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Day *</label>
              <select 
                name="day"
                value={formData.day}
                onChange={handleChange}
                className="form-control"
              >
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
              </select>
            </div>
            <div className="form-group">
              <label>Max Students *</label>
              <input 
                type="number"
                name="maxStudents"
                value={formData.maxStudents}
                onChange={handleChange}
                className="form-control"
                min="1"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Time *</label>
              <input 
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label>End Time *</label>
              <input 
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {isEditMode ? 'Update Course' : 'Add Course'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/admin')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;
