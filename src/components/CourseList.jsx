import CourseCard from "./CourseCard";

function CourseList({ courses, onEnroll }) {
  return (
    <section className="courses-section" id="courses">
      <h2>Our Courses</h2>

      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            name={course.name}
            description={course.description}
            instructor={course.instructor}
            duration={course.duration}
            price={course.price}
            image={course.image}
            onEnroll={() => onEnroll(course.name)}
          />
        ))}
      </div>
    </section>
  );
}

export default CourseList;