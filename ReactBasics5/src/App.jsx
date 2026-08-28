import Card from "./components/Card";
import Example1 from "./components/Example";
const App = () => {
  const users = [
    {
      name: "Arnold",
      age: 22,
      profile: "Frontend Developer",
      city: "Ahmedabad",
      profilePhoto: "https://i.pravatar.cc/150?img=46",
    },
    {
      name: "Karan",
      age: 24,
      profile: "Backend Developer",
      city: "Mumbai",
      profilePhoto: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "Anas",
      age: 21,
      profile: "UI/UX Designer",
      city: "Bangalore",
      profilePhoto: "https://i.pravatar.cc/150?img=4",
    },
    {
      name: "Aman",
      age: 23,
      profile: "Full Stack Developer",
      city: "Delhi",
      profilePhoto: "https://i.pravatar.cc/150?img=2",
    },
  ];
  return (
    <div>
      {users.map(function (user, idx) {
        return (
          <Card
            key={idx}
            name={user.name}
            age={user.age}
            profile={user.profile}
            city={user.city}
            pfp={user.profilePhoto}
          />
        );
      })}
      <Example1 name="James Bond" />
    </div>
  );
};

export default App;
