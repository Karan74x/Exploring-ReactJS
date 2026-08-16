import PropTypes from "prop-types";

// Props = read-only data passed from Parent → Child
// Parent: App.jsx
// Child: Student.jsx
// Syntax: <Component key={value} />

// Default values are used when props are not passed.
function Student({ name = "Guest", age = 0, isStudent = false, grade = "F" }) {
  return (
    <div className="student">
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Student: {isStudent ? "Yes" : "No"}</p>
      <p>Grade: {grade}</p>
    </div>
  );
}

// PropTypes = checks the data type of props.
// Wrong type → warning in the console.

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isStudent: PropTypes.bool,
  grade: PropTypes.string,
};

export default Student;
