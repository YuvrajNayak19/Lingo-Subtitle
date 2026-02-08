import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import AnalysisView from "@/react-app/pages/AnalysisView";
import CreateAnalysis from "@/react-app/pages/CreateAnalysis";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/analysis/:id" element={<AnalysisView />} />
        <Route path="/create" element={<CreateAnalysis />} />
      </Routes>
    </Router>
  );
}
