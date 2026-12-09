import { createRoot } from "react-dom/client";
import Projects from "./Projects.jsx";

export function mountProjects() {
  const el = document.getElementById("projects-root");
  if (!el) return;
  createRoot(el).render(<Projects />);
}
