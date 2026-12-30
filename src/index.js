import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import NewContact from "./NewContact";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <NewContact />
  </StrictMode>
);
