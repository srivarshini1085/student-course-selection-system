# Student Course Selection and Scheduling Platform

A responsive React-based web application for managing student course selection, scheduling, and registration with automatic conflict detection.

## Features

### Student Features
- Browse available courses with detailed information
- Register for courses with real-time seat availability
- Automatic time conflict detection
- View personalized schedule (table and weekly view)
- Drop courses
- Search and filter courses by day
- View total credits

### Admin Features
- View all courses and enrollment statistics
- Add new courses
- Edit existing courses
- Delete courses
- Time conflict validation for course scheduling
- View registered students per course

### Core Functionality
- **Conflict Detection**: Prevents registration for courses with overlapping times on the same day
- **Seat Management**: Tracks available seats and prevents over-enrollment
- **Role-Based Access**: Separate dashboards for students and admins
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Notifications**: Success and error messages for all actions

## Technology Stack

- **React** (Functional Components + Hooks)
- **React Router DOM** (Navigation)
- **Context API** (State Management)
- **CSS** (Styling)
- **Dummy JSON Data** (No backend required)

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation bar component
│   ├── CourseCard.js      # Reusable course card component
│   └── Footer.js          # Footer component
├── pages/
│   ├── Home.js            # Landing page
│   ├── Login.js           # Login page with role selection
│   ├── StudentDashboard.js # Student course browsing
│   ├── MySchedule.js      # Student schedule view
│   ├── AdminDashboard.js  # Admin course management
│   └── AddCourse.js       # Add/Edit course form
├── context/
│   └── CourseContext.js   # Global state management
├── data/
│   └── courses.js         # Dummy course data
├── App.js                 # Main app with routing
├── index.js               # Entry point
└── styles.css             # Global styles
```

## Installation & Setup

1. **Navigate to project directory:**
   ```bash
   cd course-scheduling-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Usage Guide

### Login
1. Navigate to the Login page
2. Select role (Student or Admin)
3. Enter any email and password (dummy authentication)
4. Click Login

### Student Workflow
1. **Browse Courses**: View all available courses on the dashboard
2. **Search/Filter**: Use search bar or filter by day
3. **Register**: Click "Register" button on desired courses
4. **View Schedule**: Navigate to "My Schedule" to see registered courses
5. **Drop Course**: Click "Drop" button to remove a course

### Admin Workflow
1. **View Courses**: See all courses with enrollment statistics
2. **Add Course**: Click "Add New Course" and fill in the form
3. **Edit Course**: Click "Edit" button on any course
4. **Delete Course**: Click "Delete" button to remove a course

## Key Features Explained

### Time Conflict Detection
The system automatically checks for time conflicts when:
- Students register for courses
- Admins add/edit courses

**Conflict occurs when:**
- Courses are on the same day
- Time slots overlap

### Seat Management
- Tracks registered students vs. maximum capacity
- Prevents registration when course is full
- Updates seat count in real-time

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Adaptive navigation
- Touch-friendly buttons

## Color Theme

- **Primary**: Blue (#1e3c72, #2a5298)
- **Background**: Light Gray (#f5f7fa)
- **Success**: Green (#4caf50)
- **Error**: Red (#f44336)
- **Text**: Dark Gray (#333)

## Sample Data

The application includes 10 pre-loaded courses covering:
- Computer Science fundamentals
- Advanced topics (AI, ML, Cloud Computing)
- Various days and time slots
- Different credit hours (3-4 credits)
- Varying enrollment capacities

## Future Enhancements (Optional)

- Backend integration with REST API
- User authentication with JWT
- Database persistence
- Email notifications
- PDF schedule export
- Course prerequisites
- Waitlist functionality
- Grade management
- Student profiles

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is created for educational purposes.

## Author

Created as a demonstration of React development skills including:
- Component architecture
- State management with Context API
- Routing with React Router
- Form handling and validation
- Responsive CSS design
- Business logic implementation

---

**Note**: This is a frontend-only application using dummy data. No backend server is required to run the application.
