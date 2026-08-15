//props =   read-only properties that are shared between components
//          A Parent component can send data to a child component
//         <Component key=value />

//Parent Component -> App.jsx
//child component -> Student.jsx

function Student(props) {
  return (
    <div className="student">
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Student: {props.isStudent ? "Yes" : "No"}</p>
      <p>Grade: {props.grade}</p>
    </div>
  );
}

export default Student;
