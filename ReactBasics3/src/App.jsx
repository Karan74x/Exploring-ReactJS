
import UserGreeting from "./UserGreeting";

function App() {
  return (
    <>
      <UserGreeting isLoggedIn={true} username="Karan74x" />
      <UserGreeting username="Bond" />
      <UserGreeting isLoggedIn={true} />
    </>
  );
}

export default App;
