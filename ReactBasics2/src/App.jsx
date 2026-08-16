import Card from "./Card";
import Card2 from "./Card2";
import Student from "./Student";
const App = () => {
  return (
    <>
      <Card />
      <Card2 />
      <Student name={74} age={90} grade="A" isStudent={true} />
      <Student name="Anas" age={22} grade="A+" isStudent={false} />
      <Student name="Aman" age={16} grade={80} isStudent={true} />
      <Student />
    </>
  );
};

export default App;
