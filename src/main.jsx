import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import { Header } from "./Component/Header";
import { Hero } from "./Component/Hero";
import { About } from "./Component/About";
import { Projects } from "./Component/Projects";
import { Resume } from "./Component/Resume";
import { Contact } from "./Component/Contact";
import { Footer } from "./Component/Footer";
import { App } from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <Hero />
    <About />
    <Projects />
    <Resume />
    <Contact />
    <Footer />
  </StrictMode>
);
