import Card from "./Card";
import Card2 from "./Card2";
import Student from "./Student.jsx";
const App = () => {
  return (
    <>
      <Card />
      <Card2 />
      <Student name="Karan" age={22} grade="A" isStudent={true} />
      <Student name="Anas" age={22} grade="A+" isStudent={false} />
      <Student name="Aman" age={16} grade="B" isStudent={true} />
    </>
  );
};

export default App;
