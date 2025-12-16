// import { createContext, useState, useEffect } from "react";
// import axios from "axios";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem("token"));
//   const [loading, setLoading] = useState(true);

//   // Configure Axios to always send the token if it exists
//   if (token) {
//     axios.defaults.headers.common["x-auth-token"] = token;
//   } else {
//     delete axios.defaults.headers.common["x-auth-token"];
//   }

//   // Login Function
//   const login = async (email, password) => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });
      
//       // Save token to browser storage
//       localStorage.setItem("token", res.data.token);
//       setToken(res.data.token);
      
//       // Reload page to apply headers
//       window.location.href = "/";
//     } catch (err) {
//       console.error(err);
//       throw err; // Send error back to the Login component
//     }
//   };

//   // Register Function
//   const register = async (name, email, password) => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/register", {
//         name,
//         email,
//         password,
//       });

//       localStorage.setItem("token", res.data.token);
//       setToken(res.data.token);
//       window.location.href = "/";
//     } catch (err) {
//       console.error(err);
//       throw err;
//     }
//   };

//   // Logout Function
//   const logout = () => {
//     localStorage.removeItem("token");
//     setToken(null);
//     setUser(null);
//     window.location.href = "/login";
//   };

//   return (
//     <AuthContext.Provider value={{ token, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  // Helper: Decode the Token to get User ID
  const getUserFromToken = (token) => {
    try {
      if (!token) return null;
      // JWT has 3 parts separated by dots. The 2nd part is the payload.
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      
      const decoded = JSON.parse(jsonPayload);
      return decoded.user; // This contains { id: "..." }
    } catch (error) {
      return null;
    }
  };

  // Run this whenever the token changes (Login or Page Refresh)
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["x-auth-token"] = token;
      const userData = getUserFromToken(token);
      setUser(userData); // Now 'user' has { id: "..." }
    } else {
      delete axios.defaults.headers.common["x-auth-token"];
      setUser(null);
    }
    setLoading(false);
  }, [token]);

  // Login Function
  const login = async (email, password) => {
    try {
      const res = await axios.post("https://mini-event-backend.onrender.com/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      // User state will update automatically due to useEffect above
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  // Register Function
  const register = async (name, email, password) => {
    try {
      const res = await axios.post("https://mini-event-backend.onrender.com/api/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};