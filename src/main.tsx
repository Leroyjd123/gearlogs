
import { createRoot } from "react-dom/client";
import App from "./frontend/App.tsx"; // V1 App (Restored)
// import AppV2 from "./ui-v2/AppV2.tsx"; // V2 App (Development)
import "./styles/index.css"; // Restore global styles for V1

createRoot(document.getElementById("root")!).render(<App />);

