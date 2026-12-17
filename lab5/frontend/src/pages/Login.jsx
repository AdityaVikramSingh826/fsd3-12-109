const Login = ({ setIsLoggedIn }) => {
    return <>
        <h1>Login Page</h1>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button onClick={() => setIsLoggedIn(true)}>Login</button>
    </>;
};

export default Login;
