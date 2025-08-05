import { createContext } from "react";

const Context = createContext(null)


export default Context
// context.js
// import { createContext, useState, useEffect } from "react";

// export const Context = createContext(null);

// export const ContextProvider = ({ children }) => {
//   const [darkMode, setDarkMode] = useState(() => {
//     if (typeof window !== 'undefined') {
//       const saved = localStorage.getItem('darkMode');
//       return saved === 'true';
//     }
//     return false;
//   });

//   useEffect(() => {
//     document.documentElement.classList.toggle('dark', darkMode);
//     localStorage.setItem('darkMode', darkMode);
//   }, [darkMode]);

//   const toggleDarkMode = () => {
//     setDarkMode(!darkMode);
//   };

//   return (
//     <Context.Provider value={{ darkMode, toggleDarkMode }}>
//       {children}
//     </Context.Provider>
//   );
// };

// export default Context;