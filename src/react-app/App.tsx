import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import ServiceDetail from "@/react-app/pages/ServiceDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service" element={<ServiceDetail />} />
      </Routes>
    </Router>
  );
}
