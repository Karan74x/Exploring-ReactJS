// Conditional rendering = rendering different UI based on a condition.
// Example: show Welcome if logged in, otherwise show Login.

function UserGreeting({ isLoggedIn = false, username = "guest" }) {
  return isLoggedIn ? (
    <h2 className="wlcm">Welcome {username}</h2>
  ) : (
    <h2 className="login">Please log in to continue</h2>
  );
}

export default UserGreeting;
