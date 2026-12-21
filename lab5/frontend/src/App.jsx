// import MyButton from "./MyButton";

import Registration from "./Components/Registration";

// const User = () => {
//   const data = {
//     name: "Ramesh Mishra",
//     age: 32,
//     isAdmin: false,
//     theme: "dark",
//   };

//   return (
//     <>
//       <h1>Name : {data.name}</h1>
//       <h2>Age: {data.age}</h2>
//     </>
//   );
// };

// const Book = (props) => {
//   return (
//     <>
//       <h1>Book Name: {props.name}</h1>
//       <h2>Price: {props.price}</h2>
//       <h3>Author: {props.author}</h3>
//     </>
//   );
// };

// function App() {
//   const bookData = [
//     {
//       name: "Let Us Java",
//       author: "Yashwant Kanitkar",
//       price: 750,
//     },
//     {
//       name: "Let Us React",
//       author: "Vikash Kanitkar",
//       price: 950,
//     },
//     {
//       name: "Let Us NodeJs",
//       author: "Suresh Kanitkar",
//       price: 650,
//     },
//   ];

//   return (
//     <>
//       {/* <MyButton />
//       {/* <h1>Welcome to React</h1>
//       <User />
//       <Book name="let Us c" author="Yashwant Kanitkar" price="355" />
//       <Book {...bookData[0]} />
//       <Book {...bookData[1]} />
//       <Book {...bookData[2]} /> */}
//     </>
//   ); */}
// }

// export default App;

// import { useState } from "react";
// import MyButton from "./MyButton";
// import Home from "./pages/Home";
// import Login from "./pages/Login";

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   // if else by ternary operator
//   return (isLoggedIn ? <Home setIsLoggedIn={setIsLoggedIn} /> : <Login setIsLoggedIn={setIsLoggedIn} />);

//   // agar ye hai toh woh hoga
//   // return isLoggedIn && <Home />;

//   // return isLoggedIn || <Login />;
// }

// export default App;

function App() {
  return <Registration />;
}

export default App;