const Home = ({ setIsLoggedIn }) => {
    const handleLogout = () => {
        setIsLoggedIn(false);
    }
  return (
    <>
      <h1>Home Page</h1>
      <h2>You are Logged In</h2>
      <button onClick={() => setIsLoggedIn(false)}>Logout</button>
    </>
  );
};

export default Home;
