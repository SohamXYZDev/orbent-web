import { BrowserRouter, Routes, Route } from "react-router-dom";
import Waitlist from "./pages/Waitlist";
import Draft from "./pages/Draft";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Draft from "./pages/Draft";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Waitlist />} />
        <Route path="/draft" element={<Draft />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<Waitlist />} />
      </Routes>
    </BrowserRouter>
  );
}
