import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./lib/mock-api";

createRoot(document.getElementById("root")!).render(<App />);