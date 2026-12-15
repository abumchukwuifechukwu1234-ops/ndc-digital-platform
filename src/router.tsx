import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import MainLayout from "./layouts/MainLayout";

import About from "./About";
import Agenda from "./Agenda";
import Leadership from "./Leadership";
import Newsroom from "./Newsroom";
import Opportunities from "./Opportunities";
import Events from "./Events";
import Contact from "./Contact";

function NotFound() {
  return (
    <div style={{ padding: "100px 20px", textAlign: "center" }}>
      <h1>404</h1>
      <p>This page could not be found.</p>
    </div>
  );
}

export default function Router() {
  return (
    <BrowserRouter basename="/ndc-digital-platform">

      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<App />} />

          <Route path="/about" element={<About />} />

          <Route path="/agenda" element={<Agenda />} />

          <Route path="/leadership" element={<Leadership />} />

          <Route path="/newsroom" element={<Newsroom />} />

          <Route path="/opportunities" element={<Opportunities />} />

          <Route path="/events" element={<Events />} />

          <Route path="/contact" element={<Contact />} />

        </Route>

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}