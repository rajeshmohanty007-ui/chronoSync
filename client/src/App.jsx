
import { Routes, Route } from "react-router";
import { useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";


export default function App() {
  
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate("/dashboard"); 
  };

  return (
    <Routes>
      {/* Public Terminal Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/login"
        element={<Login onLoginSuccess={handleLoginSuccess} />}
      />
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />
    </Routes>
  );
}
