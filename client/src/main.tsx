import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { captureUtms } from "./lib/lead";

captureUtms();

createRoot(document.getElementById("root")!).render(<App />);
