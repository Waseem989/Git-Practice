import Navbar from "./componets/Navbar.jsx";
import { Routes, Route } from "react-router";
import Events from "./Events.jsx";
import Forms from "./Forms.jsx";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Events />} />
        <Route path="Forms" element={<Forms />} />
      </Routes>
    </>
  );
}

export default App;
