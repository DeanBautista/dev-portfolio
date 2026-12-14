import { Routes, Route, Navigate } from "react-router-dom";
import SideRail from "./components/layout/SideRail";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import useScrollToHash from "./hooks/useScrollToHash";

export default function App() {
  useScrollToHash();

  return (
    <>
      <SideRail />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}