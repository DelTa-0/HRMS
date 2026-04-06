import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import "flowbite";
import "flowbite-datepicker";
import "rsuite/dist/rsuite.css";
import { CustomProvider } from "rsuite";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@material-tailwind/react";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <CustomProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CustomProvider>
  </ThemeProvider>
);
