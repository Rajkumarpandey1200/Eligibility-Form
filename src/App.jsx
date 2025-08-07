import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EligibilityFormPage from "./pages/EligibilityFormPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/eligibility-form" element={<EligibilityFormPage />} />

      
      </Routes>
    </Router>
  );
}

export default App;
