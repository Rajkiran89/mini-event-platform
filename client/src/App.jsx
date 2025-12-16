// import React from 'react';
// import Dashboard from './pages/Dashboard';
// import { Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import CreateEvent from './pages/CreateEvent';

// // We will create these pages in the next step
// import Login from './pages/Login';
// import Register from './pages/Register';

// function App() {
//   return (
//     <AuthProvider>
//       <div className="min-h-screen bg-gray-100">
//         {/* Simple Navbar */}
//         <nav className="bg-blue-600 p-4 text-white flex justify-between">
//           <h1 className="font-bold text-xl">EventPlatform</h1>
//           <div>
//             <a href="/login" className="mr-4">Login</a>
//             <a href="/register">Register</a>
//           </div>
//         </nav>

//         {/* Page Routes */}
//         <div className="container mx-auto p-4">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/create-event" element={<CreateEvent />} />
//           </Routes>
//         </div>
//       </div>
//     </AuthProvider>
//   );
// }

// export default App;


import React, { useContext } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';

// We create a separate Navbar component so it can access AuthContext
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">EventPlatform</Link>
      <div>
        {user ? (
          <div className="flex gap-4 items-center">
            <span>Welcome, {user.name}</span> {/* Optional: Display Name */}
            <button 
              onClick={logout} 
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-sm"
            >
              Logout
            </button>
          </div>
        ) : (
          <div>
            <Link to="/login" className="mr-4 hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/create-event" element={<CreateEvent />} />
          </Routes>
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;