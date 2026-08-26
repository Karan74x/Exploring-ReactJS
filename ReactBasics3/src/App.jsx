import List from "./List";
import UserGreeting from "./UserGreeting";

function App() {
  const name = "Karan";

  function greet() {
    console.log(`Hello`);
  }

  return (
    <div>
      <UserGreeting isLoggedIn={true} username="Karan74x" />
      <UserGreeting username="Bond" />
      <UserGreeting isLoggedIn={true} />
      <List />
    </div>
  );
}

export default App;
