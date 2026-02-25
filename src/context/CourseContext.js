import React, { createContext, useState, useContext, useMemo } from "react";
import { initialCourses } from "../data/courses";

const CourseContext = createContext();

export const useCourseContext = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error("useCourseContext must be used within CourseProvider");
  }
  return context;
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState(initialCourses);
  const [registeredCourses, setRegisteredCourses] = useState([]);
  const [userRole, setUserRole] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterDay, setFilterDay] = useState("All");

  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "",
  });

  // =============================
  // Notification
  // =============================
  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: "", type: "" });
    }, 3000);
  };

  // =============================
  // Time Utilities
  // =============================
  const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const hasTimeConflict = (newCourse) => {
    return registeredCourses.some((course) => {
      if (course.day !== newCourse.day) return false;

      const newStart = timeToMinutes(newCourse.startTime);
      const newEnd = timeToMinutes(newCourse.endTime);
      const existingStart = timeToMinutes(course.startTime);
      const existingEnd = timeToMinutes(course.endTime);

      return newStart < existingEnd && newEnd > existingStart;
    });
  };

  // =============================
  // Register Course
  // =============================
  const registerCourse = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    if (registeredCourses.some((c) => c.id === courseId)) {
      showNotification("Already registered for this course", "error");
      return;
    }

    if (course.registeredStudents >= course.maxStudents) {
      showNotification("Course is full", "error");
      return;
    }

    if (hasTimeConflict(course)) {
      showNotification("Time conflict detected", "error");
      return;
    }

    setRegisteredCourses([...registeredCourses, course]);

    setCourses(
      courses.map((c) =>
        c.id === courseId
          ? { ...c, registeredStudents: c.registeredStudents + 1 }
          : c
      )
    );

    showNotification("Successfully registered!", "success");
  };

  // =============================
  // Drop Course
  // =============================
  const dropCourse = (courseId) => {
    setRegisteredCourses(
      registeredCourses.filter((c) => c.id !== courseId)
    );

    setCourses(
      courses.map((c) =>
        c.id === courseId
          ? { ...c, registeredStudents: c.registeredStudents - 1 }
          : c
      )
    );

    showNotification("Course dropped", "success");
  };

  // =============================
  // Admin Functions
  // =============================
  const addCourse = (newCourse) => {
    if (courses.some((c) => c.id === newCourse.id)) {
      showNotification("Course ID already exists", "error");
      return;
    }

    setCourses([
      ...courses,
      { ...newCourse, registeredStudents: 0 },
    ]);

    showNotification("Course added", "success");
  };

  const updateCourse = (courseId, updatedCourse) => {
    setCourses(
      courses.map((c) =>
        c.id === courseId
          ? { ...updatedCourse, registeredStudents: c.registeredStudents }
          : c
      )
    );

    showNotification("Course updated", "success");
  };

  const deleteCourse = (courseId) => {
    setCourses(courses.filter((c) => c.id !== courseId));
    setRegisteredCourses(
      registeredCourses.filter((c) => c.id !== courseId)
    );

    showNotification("Course deleted", "success");
  };

  // =============================
  // Derived Data
  // =============================

  const totalCredits = useMemo(() => {
    return registeredCourses.reduce(
      (sum, course) => sum + course.credits,
      0
    );
  }, [registeredCourses]);

  const filteredCourses = useMemo(() => {
    return courses
      .filter((course) =>
        filterDay === "All" ? true : course.day === filterDay
      )
      .filter((course) =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [courses, searchTerm, filterDay]);

  // =============================
  // Context Value
  // =============================
  const value = {
    courses: filteredCourses,
    registeredCourses,
    totalCredits,

    userRole,
    setUserRole,

    searchTerm,
    setSearchTerm,
    filterDay,
    setFilterDay,

    registerCourse,
    dropCourse,
    addCourse,
    updateCourse,
    deleteCourse,

    notification,
    showNotification,
  };

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};