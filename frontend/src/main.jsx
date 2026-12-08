import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import HowBuilt from "./pages/HowBuilt.jsx";
import Demo from "./pages/Demo.jsx";
import Model from "./pages/Model.jsx";
import NotFound from "./components/NotFound.jsx";
import "./index.css";

function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-was-built" element={<HowBuilt />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/model" element={<Model />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
