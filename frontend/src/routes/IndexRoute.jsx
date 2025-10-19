import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Bot from "../pages/Bot.jsx";

const IndexRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bot" element={<Bot />} />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
};

export default IndexRoute;
