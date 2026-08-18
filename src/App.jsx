import { useState } from "react";
import Navbar from "./components/Navbar";
import CourseList from "./components/CourseList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  const courses = [
    {
      id: 1,
      name: "Web Development",
      description: "Learn HTML, CSS and JavaScript from basics to advanced.",
      instructor: "John Smith",
      duration: "8 Weeks",
      price: 2999,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
      id: 2,
      name: "Python Programming",
      description: "Learn Python programming and build real-world projects.",
      instructor: "Sarah Johnson",
      duration: "6 Weeks",
      price: 2499,
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935"
    },
    {
      id: 3,
      name: "Data Analytics",
      description: "Master Excel, SQL, Python and data visualization.",
      instructor: "David Wilson",
      duration: "10 Weeks",
      price: 3499,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    },
    {
      id: 4,
      name: "React Development",
      description: "Build modern and responsive websites using React.",
      instructor: "Emily Brown",
      duration: "7 Weeks",
      price: 2999,
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
    }
  ];

  const handleEnroll = (courseName) => {
    setMessage(`Successfully Enrolled in ${courseName}!`);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div>
      <Navbar />

      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Welcome to LearnHub</h1>

          <p>
            Learn new skills and build your future with our online courses.
          </p>

          <a href="#courses" className="hero-button">
            Explore Courses
          </a>
        </div>
      </section>

      <section className="counter">
        <h2>Available Courses: {courses.length}</h2>
      </section>

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      <CourseList
        courses={courses}
        onEnroll={handleEnroll}
      />

      <section className="about" id="about">
        <h2>About LearnHub</h2>
        <p>
          LearnHub is an online learning platform designed to help students
          develop practical skills through quality courses.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default App;