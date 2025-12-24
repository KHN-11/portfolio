import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import WelcomeScreen from "./WelcomeScreen";
import MatnieeSearch from "./MatnieeSearch/src/MatnieeSearch";
const router = createBrowserRouter([
  { path: "/", element: <WelcomeScreen /> },
  { path: "/matnieeSearch", element: <MatnieeSearch /> },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
