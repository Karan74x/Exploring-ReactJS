//Components are jsx files which we create to use in our app.jsx

import Food from "./Food"; // Food components
import Footer from "./Footer"; //Footer Componemt
import Header from "./Header"; // Header Component
import Info from "./Info";

const App = () => {
  return (
    <>
      <Footer />
      <br />
      <Header />
      <br />
      <Info />

      <Food />
      <Footer />
    </>
  );
};

export default App;

//              Notes
// React is all About reusing Components.

// A component is small section of code that can include JavaScript and HTML

//Your function will return the code and make it reusable
