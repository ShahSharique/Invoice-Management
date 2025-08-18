import "./App.css";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Login from "./component/Login1.jsx";
import Dashboard from "./component/Dashboard.jsx";
import { Navigate } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import About from "./component/About.jsx";
import Team from "./component/Team.jsx";
import Accordion from "./component/Accordion.jsx";

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
function AppContent() {
  const location = useLocation();
  const LogedIn = !!localStorage.getItem("acesstoken");
  return (
    <div>
      {LogedIn && location.pathname !== "/login" && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/team" element={<Team />} /> */}
        <Route path="/team" element={<Accordion/>}/>
      </Routes>
    </div>
  );
}
export default App;
