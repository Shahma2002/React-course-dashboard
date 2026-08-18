function CourseCard({
  name,
  description,
  instructor,
  duration,
  price,
  image,
  onEnroll
}) {
  return (
    <div className="course-card">
      <img src={image} alt={name} className="course-image" />

      <div className="course-content">
        <h3>{name}</h3>

        <p>{description}</p>

        <p>
          <strong>Instructor:</strong> {instructor}
        </p>

        <p>
          <strong>Duration:</strong> {duration}
        </p>

        <p className="price">
          <strong>Price:</strong> ₹{price}
        </p>

        <button onClick={onEnroll}>
          Enroll Now
        </button>
      </div>
    </div>
  );
}

export default CourseCard;