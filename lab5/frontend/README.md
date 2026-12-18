# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# USESTATE
It will return two state
1. variable 
2. function 

The function can be use to update the variables value. It is a function that is available in react and it takes default value of variable.

# useState
It is a function of react package thaht will manage page state means update on page (html) of anything like button click, validation error, variable value change , etc.
It returns two things: 
1. A variable
2. A function
Eg: 
`const [islogin,setlogin]=useState(false);`
`const [count,setCount]=useState(0)`
`const [products,setProducts]=useState([])`
`const [error,setError]=useState();`
`const[loading,setLoading]= 

# useEffect
It is a function in react package that will automatically execute some course after page load.It also contains a dependency array that will tell how many times useeffect will execute if it is blank then it executes only once.