//Implementing React-Router-Dom -> Routes, Route
import { useContext } from "react";
import { DataContext } from "./context/UserContext";

const App = () => {
  const data = useContext(DataContext);
  console.log(data);
  // const users = [
  //   {
  //     name: "Arnold",
  //     age: 22,
  //     profile: "Frontend Developer",
  //     city: "Ahmedabad",
  //     profilePhoto: "https://i.pravatar.cc/150?img=46",
  //   },
  //   {
  //     name: "Karan",
  //     age: 24,
  //     profile: "Backend Developer",
  //     city: "Mumbai",
  //     profilePhoto: "https://i.pravatar.cc/150?img=3",
  //   },
  //   {
  //     name: "Anas",
  //     age: 21,
  //     profile: "UI/UX Designer",
  //     city: "Bangalore",
  //     profilePhoto: "https://i.pravatar.cc/150?img=4",
  //   },
  //   {
  //     name: "Aman",
  //     age: 23,
  //     profile: "Full Stack Developer",
  //     city: "Delhi",
  //     profilePhoto: "https://i.pravatar.cc/150?img=2",
  //   },
  // ];

  return (
    <div>
      {/* <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> */}

      {/* {users.map(function (user, idx) {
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
      <br />
      <Photos /> */}
      <h1> This is app.js brother {data}</h1>
    </div>
  );
};

export default App;
